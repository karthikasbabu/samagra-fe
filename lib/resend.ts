import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);
const fromEmail = process.env.RESEND_FROM_EMAIL!;
const vpEmail = process.env.VP_EMAIL!;

export async function sendVPEmail(data: {
  jobFunction: string;
  clientName: string;
  companyName: string;
  designation: string;
  location: string;
  contactNumber: string;
  email: string;
  numberOfEmployees: number;
  candidateEmails: string;
  createdAt: string;

  // 🔥 JD attachment
  jdFileName: string;
  jdFileBuffer: Buffer; // or base64 string
}) {
  await resend.emails.send({
    from: `HR Alerts <${fromEmail}>`,
    to: [vpEmail],
    subject: "⚠️ Escalation: HR Request Not Acknowledged (24+ hours)",
    html: `
      <h2>New Psychometric Assessment Request</h2>

      <p style="color:#b91c1c; font-weight:600;">
        ⚠️ <strong>Escalation Notice:</strong> HR has not acknowledged this request within 24 hours.
      </p>

      <h3>Job Details</h3>
      <p><strong>Job Function:</strong> ${data.jobFunction}</p>

      <h3>Client Details</h3>
      <p><strong>Client Name:</strong> ${data.clientName}</p>
      <p><strong>Company Name:</strong> ${data.companyName}</p>
      <p><strong>Designation:</strong> ${data.designation}</p>
      <p><strong>Location:</strong> ${data.location}</p>
      <p><strong>Contact Number:</strong> ${data.contactNumber}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Number of Employees:</strong> ${data.numberOfEmployees}</p>

      <h3>Candidate Details</h3>
      <p>${data.candidateEmails}</p>

      <p style="margin-top:16px;">
        📎 Job Description attached
      </p>

      <p style="color:#b91c1c; font-weight:600;">
        ⏰ This request was created on
        <strong>${new Date(data.createdAt).toLocaleString()}</strong>
        and is pending acknowledgement.
      </p>
    `,
    attachments: [
      {
        filename: data.jdFileName,
        content: data.jdFileBuffer,
      },
    ],
  });
}
