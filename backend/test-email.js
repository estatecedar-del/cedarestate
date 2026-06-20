import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

async function testEmail() {
  console.log('Testing email...');
  console.log('Email User:', process.env.EMAIL_USER);
  console.log('Email Pass:', process.env.EMAIL_PASS ? '✓ Set' : '✗ Missing');
  console.log('Email Receiver:', process.env.EMAIL_RECEIVER);

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_RECEIVER,
      subject: 'Test Email from Cedar Estate',
      text: 'This is a test email. If you received this, email is working!',
    });
    console.log('✅ Email sent successfully! Check your inbox.');
  } catch (error) {
    console.log('❌ Email failed:');
    console.log(error.message);
  }
}

testEmail();