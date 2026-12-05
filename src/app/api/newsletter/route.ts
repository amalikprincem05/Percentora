import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { connectDB } from '@/lib/mongodb';
import { NewsletterSubscriber } from '@/models/NewsletterSubscriber';
import { checkRateLimit } from '@/lib/rateLimit';

const NewsletterSchema = z.object({
  email: z.string().email('Please enter a valid email address').max(150),
});

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (!checkRateLimit(`newsletter:${ip}`, 5, 60_000)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again shortly.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = NewsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid email address.' },
        { status: 400 }
      );
    }

    await connectDB();

    const existing = await NewsletterSubscriber.findOne({ email: parsed.data.email });
    if (existing) {
      return NextResponse.json(
        { success: true, message: 'You are already subscribed to Percentora math & finance tips!' },
        { status: 200 }
      );
    }

    await NewsletterSubscriber.create({ email: parsed.data.email });

    return NextResponse.json(
      { success: true, message: 'Successfully subscribed! Welcome to Percentora.' },
      { status: 201 }
    );
  } catch (err) {
    console.error('Newsletter API error:', err);
    return NextResponse.json(
      { success: false, error: 'Subscription service temporarily unavailable.' },
      { status: 500 }
    );
  }
}
