import { NextResponse } from 'next/server';
import { z } from 'zod';
import { profile } from '@/data/profile';

export const runtime = 'nodejs';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid form submission' }, { status: 400 });
    }
    const { name, email, message } = parsed.data;

    // Log payload on the server (stubbed handler)
    // In production, wire Nodemailer or Resend here if desired.
    console.log('[contact] new message', { to: profile.email, name, email, message });

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to send. Please try again later.' }, { status: 500 });
  }
}


