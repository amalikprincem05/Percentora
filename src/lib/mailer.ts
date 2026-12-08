import nodemailer from 'nodemailer';

interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendContactEmails({ name, email, subject, message }: ContactEmailPayload) {
  const ownerEmail = process.env.OWNER_EMAIL || 'percentora@gmail.com';
  const smtpUser = process.env.SMTP_USER || ownerEmail;
  const smtpPass = process.env.SMTP_PASS || '';
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  if (!smtpPass) {
    console.warn(
      'SMTP_PASS is not configured in environment variables. Contact message saved to MongoDB, skipping email dispatch.'
    );
    return { sent: false, reason: 'SMTP_PASS_MISSING' };
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  // 1) Email to Website Owner (percentora@gmail.com) with the user's question/message
  const ownerMailPromise = transporter.sendMail({
    from: `"Percentora Contact Form" <${smtpUser}>`,
    to: ownerEmail,
    replyTo: email,
    subject: `[Percentora Contact] ${subject} — from ${name}`,
    text: `New Contact Form Submission on Percentora

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background: #0b1736; color: #ffffff; padding: 20px 24px;">
          <h2 style="margin: 0; font-size: 18px;">New Contact Form Inquiry — Percentora</h2>
        </div>
        <div style="padding: 24px; color: #0f172a; line-height: 1.6;">
          <p style="margin-top: 0;">You received a new message from the contact form on <strong>Percentora</strong>:</p>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold; width: 110px;">Name:</td>
              <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Email:</td>
              <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Subject:</td>
              <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(subject)}</td>
            </tr>
          </table>
          <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border-left: 4px solid #2563eb;">
            <strong>User Question / Message:</strong>
            <p style="white-space: pre-wrap; margin-bottom: 0;">${escapeHtml(message)}</p>
          </div>
        </div>
      </div>
    `,
  });

  // 2) Thank-You Confirmation Email to the User who submitted the form
  const userThankYouPromise = transporter.sendMail({
    from: `"Percentora Support" <${smtpUser}>`,
    to: email,
    replyTo: ownerEmail,
    subject: `Thank you for contacting Percentora! (${subject})`,
    text: `Hi ${name},

Thank you for reaching out to Percentora! We have received your message regarding "${subject}" and our team will review it and reply to you shortly.

Your submitted message:
${message}

Best regards,
Percentora Team
https://percentora.com`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background: #2563eb; color: #ffffff; padding: 22px 24px;">
          <h2 style="margin: 0; font-size: 20px;">Thank You for Contacting Percentora!</h2>
        </div>
        <div style="padding: 24px; color: #0f172a; line-height: 1.65;">
          <p style="margin-top: 0;">Hi <strong>${escapeHtml(name)}</strong>,</p>
          <p>Thank you for getting in touch with <strong>Percentora</strong>. We have received your message and our team will review your question and get back to you as soon as possible.</p>
          <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border-left: 4px solid #2563eb; margin: 18px 0;">
            <div style="font-size: 13px; color: #475569; margin-bottom: 6px;"><strong>Subject:</strong> ${escapeHtml(subject)}</div>
            <div style="font-size: 14px; color: #0f172a; white-space: pre-wrap;">${escapeHtml(message)}</div>
          </div>
          <p style="margin-bottom: 0;">Warm regards,<br/><strong>The Percentora Team</strong><br/><a href="https://percentora.com" style="color: #2563eb;">https://percentora.com</a></p>
        </div>
      </div>
    `,
  });

  await Promise.all([ownerMailPromise, userThankYouPromise]);
  return { sent: true };
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
