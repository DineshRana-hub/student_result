import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,      // your email
    pass: process.env.SMTP_PASS,      // app password
  },
});

interface MailOptions {
  to: string;
  subject: string;
  text: string;
}

export default async function sendEmail({ to, subject, text }: MailOptions) {
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to,
    subject,
    text,
  });
}
