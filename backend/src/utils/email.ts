import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendContactEmail = async (data) => {
  const { name, email, phone, message } = data;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_RECEIVER,
    subject: `📩 New Contact Form Submission from ${name}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
      <hr>
      <p style="color: #666; font-size: 12px;">Sent from Cedar Estate website</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Contact email sent successfully');
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

export const sendCareerEmail = async (data) => {
  const { name, email, phone, jobTitle, experience } = data;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_RECEIVER,
    subject: `💼 New Career Application for ${jobTitle} from ${name}`,
    html: `
      <h2>New Career Application</h2>
      <p><strong>Position:</strong> ${jobTitle}</p>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Experience:</strong></p>
      <p>${experience}</p>
      <hr>
      <p style="color: #666; font-size: 12px;">Sent from Cedar Estate website</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Career email sent successfully');
  } catch (error) {
    console.error('Error sending career email:', error);
    throw error;
  }
};