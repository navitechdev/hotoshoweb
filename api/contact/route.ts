// For CORS preflight
import { NextResponse } from 'next/server';
import { sendContactEmails } from '../../src/lib/email';

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'Пожалуйста, заполните все обязательные поля' },
        { status: 400 }
      );
    }

    // Delegate sending emails to helper
    await sendContactEmails({
      name: name as string,
      email: email as string,
      phone: body.phone,
      subject: body.subject,
      message: message as string,
    });

    return NextResponse.json({ success: true, message: 'Ваше сообщение успешно отправлено. Мы свяжемся с вами в ближайшее время.' });
  } catch (err) {
    console.error('Error sending email:', err);
    return NextResponse.json(
      { success: false, message: 'Произошла ошибка при отправке сообщения. Пожалуйста, попробуйте еще раз позже.' },
      { status: 500 }
    );
  }
}

// For CORS in the response
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}
