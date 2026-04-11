import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { name, business, email, phone, message } = await req.json();

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  await resend.emails.send({
    from: 'LawnOrbit <hello@lawnorbit.com>',
    to: 'alex@lawnorbit.com',
    subject: `New Demo Request from ${business}`,
    html: `<h2>New Demo Request</h2><p><b>Name:</b> ${name}</p><p><b>Business:</b> ${business}</p><p><b>Email:</b> ${email}</p><p><b>Phone:</b> ${phone}</p><p><b>Message:</b> ${message || 'None'}</p>`,
  });
  return NextResponse.json({ success: true });
}
