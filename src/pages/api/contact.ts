
import type { APIRoute } from "astro";
import nodemailer from "nodemailer";

export const POST: APIRoute = async ({ request }) => {
  try {
    
    interface ContactFormData {
      firstName: string;
      lastName: string;
      email: string;
      phoneNumber: string;
      message: string;
    }

  
    const formData: ContactFormData = await request.json();
    const { firstName, lastName, email, phoneNumber, message } = formData;

    
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: import.meta.env.SMTP_USER,
        pass: import.meta.env.SMTP_PASS,
      },
    });

    
    const mailOptions = {
      from: `"Contact Form" <${import.meta.env.SMTP_USER}>`,
      to: "your-email-address@example.com",
      subject: "New Contact Form Submission",
      text: `
        Name: ${firstName} ${lastName}
        Email: ${email}
        Phone: ${phoneNumber}
        Message: ${message}
      `,
    };

    // Send the email.
    await transporter.sendMail(mailOptions);

    // Return a success response to the client.
    return new Response(
      JSON.stringify({ success: true, message: "Email sent successfully!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    // Return an error response to the client.
    return new Response(
      JSON.stringify({ success: false, message: "Error sending email" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};
