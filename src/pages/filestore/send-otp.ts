// src/pages/api/send-otp.ts
import type { APIRoute } from 'astro';
import twilio from 'twilio';
import { otpStore } from '../../lib/otpStore';

export const prerender = false; // Important for API routes that handle dynamic requests

// Retrieve Twilio credentials from environment variables
const accountSid = import.meta.env.TWILIO_ACCOUNT_SID;
const authToken = import.meta.env.TWILIO_AUTH_TOKEN;
const twilioPhoneNumber = import.meta.env.TWILIO_PHONE_NUMBER;

// Initialize Twilio client
const twilioClient = twilio(accountSid, authToken);

// Generate a random 6-digit OTP
const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

export const POST: APIRoute = async ({ request }) => {
  try {
    let { phone } = await request.json();

    if (!phone) {
      return new Response(JSON.stringify({ success: false, message: 'Phone number is required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // --- Phone Number Formatting Logic ---
    // Remove all non-digit characters except for a leading '+'
    phone = phone.replace(/[^0-9+]/g, '');

    // Assuming a Kenyan context, prepend the country code if it's missing
    if (phone.length === 9 && phone.startsWith('7')) {
      phone = `+254${phone}`;
    } else if (phone.length === 10 && phone.startsWith('07')) {
      phone = `+254${phone.substring(1)}`;
    } else if (!phone.startsWith('+')) {
      // If no country code, assume Kenyan
      phone = `+254${phone}`;
    }

    // Basic validation after formatting
    if (!phone.match(/^\+[1-9]\d{10,14}$/)) {
      return new Response(JSON.stringify({ success: false, message: 'Invalid phone number format. Please use a valid international format like +2547XXXXXXXX.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    // --- End of formatting logic ---

    const otp = generateOtp();
    const expiresAt = Date.now() + 5 * 60 * 1000; // OTP valid for 5 minutes

    otpStore.set(phone, { otp, expiresAt });
    console.log(`Generated OTP ${otp} for ${phone}. Expires at ${new Date(expiresAt).toLocaleTimeString()}`);

    // Send the OTP via Twilio SMS using the formatted number
    await twilioClient.messages.create({
      body: `Your car service booking OTP is: ${otp}. It is valid for 5 minutes.`,
      from: twilioPhoneNumber,
      to: phone,
    });

    return new Response(JSON.stringify({ success: true, message: 'OTP sent successfully!' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    console.error('Error sending OTP:', error);
    // The previous `instanceof` check was causing a runtime error.
    // We can check for specific Twilio error properties instead, like 'code' or 'status'.
    if (error && error.code) {
      return new Response(JSON.stringify({ success: false, message: `Twilio Error: ${error.message} (Code: ${error.code})` }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ success: false, message: 'An unknown error occurred while sending OTP.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
