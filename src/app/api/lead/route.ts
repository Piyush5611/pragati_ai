import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const webhookUrl =
      process.env.GOOGLE_SHEET_WEBHOOK_URL ||
      'https://script.google.com/macros/s/AKfycbyoi2H3kCZmCPwCGwm_A-6a7Ve-9MyrXg6SEOPLdhx18ZJ-SdC8FufQj4GUFdvzd8CJrw/exec';

    if (!webhookUrl) {
      console.warn('GOOGLE_SHEET_WEBHOOK_URL is not configured; lead logged only:', body);
      return NextResponse.json({ ok: true, forwarded: false });
    }

    const istTime = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }) + ' IST';

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...body,
        submittedAt: istTime,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: 'Failed to forward lead to Google Sheet' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, forwarded: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload' },
      { status: 400 }
    );
  }
}
