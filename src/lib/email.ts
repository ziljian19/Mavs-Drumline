import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL!;
const ADMIN = process.env.ADMIN_EMAIL!;

export async function sendContactNotification(data: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}) {
  await resend.emails.send({
    from: FROM,
    to: ADMIN,
    subject: `New Contact Form Submission from ${data.name}`,
    html: `
      <h2>New Contact Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ""}
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, "<br>")}</p>
    `,
  });
}

export async function sendBookingNotification(data: {
  name: string;
  email: string;
  phone?: string;
  organization?: string;
  eventName: string;
  eventDate: string;
  eventLocation?: string;
  groupSize?: number;
  message?: string;
}) {
  await resend.emails.send({
    from: FROM,
    to: ADMIN,
    subject: `New Booking Request: ${data.eventName}`,
    html: `
      <h2>New Booking Request</h2>
      <p><strong>Contact:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ""}
      ${data.organization ? `<p><strong>Organization:</strong> ${data.organization}</p>` : ""}
      <hr/>
      <p><strong>Event:</strong> ${data.eventName}</p>
      <p><strong>Date:</strong> ${data.eventDate}</p>
      ${data.eventLocation ? `<p><strong>Location:</strong> ${data.eventLocation}</p>` : ""}
      ${data.groupSize ? `<p><strong>Group Size:</strong> ${data.groupSize}</p>` : ""}
      ${data.message ? `<p><strong>Notes:</strong><br>${data.message.replace(/\n/g, "<br>")}</p>` : ""}
    `,
  });
}

export async function sendInviteEmail(data: {
  email: string;
  role: string;
  token: string;
}) {
  const inviteUrl = `${process.env.AUTH_URL}/accept-invite?token=${data.token}`;
  await resend.emails.send({
    from: FROM,
    to: data.email,
    subject: "You're invited to join Mavs Drumline",
    html: `
      <h2>You've been invited to join the Mavs Drumline member portal</h2>
      <p>Click the link below to accept your invitation and create your account using Google Sign-In.</p>
      <p><a href="${inviteUrl}" style="background:#1e40af;color:white;padding:12px 24px;border-radius:6px;text-decoration:none;display:inline-block;margin-top:12px;">Accept Invitation</a></p>
      <p style="color:#6b7280;font-size:14px;margin-top:24px;">This invite expires in 7 days. If you did not expect this email, you can safely ignore it.</p>
    `,
  });
}
