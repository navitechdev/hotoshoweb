import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Configure the email transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: process.env.EMAIL_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'Пожалуйста, заполните все обязательные поля' },
        { status: 400 }
      );
    }

    // Email options
    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM}>`,
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: `Новое сообщение с сайта: ${subject || 'Без темы'}`,
      text: `
        Имя: ${name}
        Email: ${email}
        Телефон: ${phone || 'Не указан'}
        
        Сообщение:
        ${message}
      `,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1a3c40;">Новое сообщение с сайта</h2>
          <p><strong>Имя:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Телефон:</strong> ${phone || 'Не указан'}</p>
          <p><strong>Тема:</strong> ${subject || 'Не указана'}</p>
          <div style="margin-top: 20px; padding: 15px; background-color: #f5f5f5; border-radius: 5px;">
            <h3 style="margin-top: 0; color: #1a3c40;">Сообщение:</h3>
            <p>${message.replace(/\n/g, '<br>')}</p>
          </div>
          <div style="margin-top: 30px; font-size: 12px; color: #777; border-top: 1px solid #eee; padding-top: 10px;">
            <p>Это письмо было отправлено с контактной формы сайта <a href="${process.env.NEXT_PUBLIC_SITE_URL}" style="color: #3d7b80; text-decoration: none;">${process.env.NEXT_PUBLIC_SITE_NAME}</a>.</p>
          </div>
        </div>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Send confirmation email to the user
    if (email) {
      const userMailOptions = {
        from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM}>`,
        to: email,
        subject: 'Ваше сообщение получено',
        text: `Уважаемый(ая) ${name},\n\nБлагодарим вас за обращение в питомник "Наследие Бурятии".\n\nМы получили ваше сообщение и свяжемся с вами в ближайшее время.\n\nС уважением,\nКоманда питомника "Наследие Бурятии"`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
            <div style="background-color: #1a3c40; padding: 20px; text-align: center; margin-bottom: 20px;">
              <h1 style="color: white; margin: 0;">Наследие Бурятии</h1>
              <p style="color: #a0c8cc; margin: 5px 0 0 0;">Питомник бурят-монгольских волкодавов</p>
            </div>
            
            <p>Уважаемый(ая) <strong>${name}</strong>,</p>
            
            <p>Благодарим вас за обращение в питомник "Наследие Бурятии".</p>
            
            <p>Мы получили ваше сообщение и свяжемся с вами в ближайшее время по указанным контактам.</p>
            
            <div style="margin: 30px 0; padding: 15px; background-color: #f5f9f9; border-left: 4px solid #3d7b80;">
              <p style="margin: 0; font-style: italic;">${message.length > 150 ? message.substring(0, 150) + '...' : message}</p>
            </div>
            
            <p>Если у вас есть срочный вопрос, вы можете позвонить нам по телефону:
              <a href="tel:${process.env.NEXT_PUBLIC_PHONE}" style="color: #3d7b80; text-decoration: none; font-weight: 500;">
                ${process.env.NEXT_PUBLIC_PHONE}
              </a>
            </p>
            
            <p>С уважением,<br>Команда питомника "Наследие Бурятии"</p>
            
            <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #777;">
              <p>Это письмо было отправлено автоматически. Пожалуйста, не отвечайте на него.</p>
              <p>© ${new Date().getFullYear()} Наследие Бурятии. Все права защищены.</p>
              <p>
                <a href="${process.env.NEXT_PUBLIC_SITE_URL}" style="color: #3d7b80; text-decoration: none;">
                  ${process.env.NEXT_PUBLIC_SITE_URL?.replace(/^https?:\/\//, '')}
                </a>
              </p>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(userMailOptions);
    }

    return NextResponse.json({
      success: true,
      message: 'Ваше сообщение успешно отправлено. Мы свяжемся с вами в ближайшее время.',
    });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Произошла ошибка при отправке сообщения. Пожалуйста, попробуйте еще раз позже.' 
      },
      { status: 500 }
    );
  }
}

// For CORS preflight
// export const OPTIONS = async (request: Request) => {
//   return new Response(null, {
//     status: 204,
//     headers: {
//       'Access-Control-Allow-Origin': '*',
//       'Access-Control-Allow-Methods': 'POST, OPTIONS',
//       'Access-Control-Allow-Headers': 'Content-Type',
//     },
//   });
// };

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
