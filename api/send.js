// api/send.js
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  // Only accept POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const data = await resend.emails.send({
      // Until you verify a custom domain, use Resend's testing address:
      from: 'Portfolio Contact <onboarding@resend.dev>',
      // During trial/testing with onboarding@resend.dev, 
      // Resend ONLY delivers to the email address registered on your Resend account:
      to: ['mohdrafey2207@gmail.com'],
      reply_to: email,
      subject: subject || `New message from ${name}`,
      text: `From: ${name} (${email})\n\nMessage:\n${message}`,
    });

    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to send email' });
  }
}