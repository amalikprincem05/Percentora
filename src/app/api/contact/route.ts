import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { connectDB } from '@/lib/mongodb';
import { ContactMessage } from '@/models/ContactMessage';
import { checkRateLimit } from '@/lib/rateLimit';
import { sendContactEmails } from '@/lib/mailer';

const ContactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address').max(150),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(160),
  message: z.string().min(10, 'Message must be at least 10 characters').max(3000),
  website: z.string().max(0, 'Spam detected').optional(), // Honeypot field
});

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (!checkRateLimit(`contact:${ip}`, 5, 60_000)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = ContactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid input fields.' },
        { status: 400 }
      );
    }

    await connectDB();

    await ContactMessage.create({
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject,
      message: parsed.data.message,
      ipHash: ip,
    });

    try {
      await sendContactEmails({
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject,
        message: parsed.data.message,
      });
    } catch (mailErr) {
      console.error('Contact email dispatch error:', mailErr);
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you! Your message has been sent to our team and a confirmation email has been sent to your inbox.',
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json(
      {
        success: false,
        error: 'Unable to submit your message right now. Please verify database configuration or try again later.',
      },
      { status: 500 }
    );
  }
}
