import nodemailer from 'nodemailer';

type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
};

function createTransporter() {
  if (!process.env.EMAIL_SERVER || !process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    throw new Error('Missing EMAIL_* environment variables');
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_SERVER,
    port: parseInt(process.env.EMAIL_PORT || '587'),
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
}

function adminHtmlTemplate(payload: ContactPayload) {
  const { name, email, phone, subject, message } = payload;
  return `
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
    </div>
  `;
}

function userHtmlTemplate(payload: ContactPayload) {
  const { name, message } = payload;
  const preview = message.length > 150 ? message.substring(0, 150) + '...' : message;
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #1a3c40; padding: 20px; text-align: center; margin-bottom: 20px;">
        <h1 style="color: white; margin: 0;">${process.env.NEXT_PUBLIC_SITE_NAME || 'Наш сайт'}</h1>
      </div>
      <p>Уважаемый(ая) <strong>${name}</strong>,</p>
      <p>Благодарим вас за обращение. Мы получили ваше сообщение и свяжемся с вами в ближайшее время.</p>
      <div style="margin: 30px 0; padding: 15px; background-color: #f5f9f9; border-left: 4px solid #3d7b80;">
        <p style="margin: 0; font-style: italic;">${preview}</p>
      </div>
      <p>С уважением,<br/>Команда ${process.env.NEXT_PUBLIC_SITE_NAME || 'сайта'}</p>
    </div>
  `;
}

export async function sendContactEmails(payload: ContactPayload) {
  const transporter = createTransporter();

  const adminMail = {
    from: `"${process.env.EMAIL_FROM_NAME || process.env.EMAIL_FROM || 'Site'}" <${process.env.EMAIL_FROM}>`,
    to: process.env.EMAIL_TO,
    replyTo: payload.email,
    subject: `Новое сообщение с сайта: ${payload.subject || 'Без темы'}`,
    text: `Имя: ${payload.name}\nEmail: ${payload.email}\nТелефон: ${payload.phone || 'Не указан'}\n\nСообщение:\n${payload.message}`,
    html: adminHtmlTemplate(payload),
  };

  await transporter.sendMail(adminMail);

  // confirmation to user
  if (payload.email) {
    const userMail = {
      from: adminMail.from,
      to: payload.email,
      subject: 'Ваше сообщение получено',
      text: `Спасибо, ${payload.name}. Мы получили ваше сообщение.`,
      html: userHtmlTemplate(payload),
    };

    await transporter.sendMail(userMail);
  }
}

export {};
