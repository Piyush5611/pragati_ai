import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const webhookUrl =
      process.env.GOOGLE_SHEET_WEBHOOK_URL ||
      'https://script.google.com/macros/s/AKfycbzFnNcDBj5ME528xTWUFUPbXBfJzg2SaTMnMuliq7UzUwqC3NdvHR2Z0z9qKr2hyP-HsA/exec';

    if (!webhookUrl) {
      console.warn('GOOGLE_SHEET_WEBHOOK_URL is not configured; lead logged only:', body);
      return NextResponse.json({ ok: true, forwarded: false });
    }

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...body,
        submittedAt: new Date().toISOString(),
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
