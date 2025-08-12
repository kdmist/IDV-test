import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';

// THIS LINE IS THE FIX
export const prerender = false;

// Use environment variables for security
const emailUser = import.meta.env.EMAIL_USER;
const emailPass = import.meta.env.EMAIL_PASS;

const transporter = nodemailer.createTransport({
  service: 'Gmail', // or another service like 'Outlook', 'SMTP', etc.
  auth: {
    user: emailUser,
    pass: emailPass,
  },
});

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const { date, time, phone, message } = data;

    if (!date || !time || !phone) {
      return new Response(JSON.stringify({ success: false, message: 'Missing required fields.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const mailOptions = {
      from: emailUser,
      to: emailUser, // Or another email address where you want to receive the bookings
      subject: `New Car Service Booking from ${phone}`,
      html: `
        <h1>New Car Service Booking</h1>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Time:</strong> ${time}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong> ${message || 'No message provided.'}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true, message: 'Booking submitted successfully!' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error sending email:', error);
    return new Response(JSON.stringify({ success: false, message: 'Internal server error.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
