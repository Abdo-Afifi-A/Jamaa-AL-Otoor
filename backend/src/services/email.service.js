

import nodemailer from 'nodemailer';
import config from '../config/index.js';

const createTransporter = () => {
  return nodemailer.createTransport({
    host: config.email.host,
    port: config.email.port,
    auth: {
      user: config.email.user,
      pass: config.email.pass,
    },
  });
};

const sendEmail = async (options) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: `جامع العطور <${config.email.from}>`,
    to: options.to,
    subject: options.subject,
    html: options.html,
  };

  await transporter.sendMail(mailOptions);
};


export const sendConfirmationEmail = async (userEmail, token) => {
  const confirmationUrl = `http://localhost:${config.port}/api/v1/auth/confirm/${token}`;

  const subject = 'تأكيد تسجيل حسابك في جامع العطور';

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; text-align: right; direction: rtl; line-height: 1.6;">
      <h2 style="color: #333;">أهلاً بك في جامع العطور!</h2>
      <p>شكراً جزيلاً لتسجيلك معنا. لتستطيع استخدام حسابك، الرجاء الضغط على الرابط التالي لتفعيله:</p>
      <p style="text-align: center; margin: 20px 0;">
        <a href="${confirmationUrl}" 
           style="background-color: #28a745; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-size: 16px;">
           تفعيل الحساب
        </a>
      </p>
      <p>إذا لم تقم أنت بطلب التسجيل في موقعنا، فالرجاء تجاهل هذه الرسالة.</p>
      <p style="font-size: 0.9em; color: #777;">ملاحظة: هذا الرابط صالح لمدة ساعة واحدة فقط.</p>
      <hr>
      <p style="font-size: 0.8em; color: #aaa;">فريق جامع العطور</p>
    </div>
  `;

  await sendEmail({
    to: userEmail,
    subject: subject,
    html: htmlContent,
  });

  console.log(`Confirmation email sent to ${userEmail}`);
};