import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);
const fromEmail = process.env.RESEND_FROM_EMAIL!;
const vpEmail = process.env.VP_EMAIL!;

export async function sendVPEmail(data: {
  jobFunction: string;
  otherJobFunction: string | null; // For "Others" case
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
    subject: "⚠️ Escalation: Psychometric Request Not Acknowledged (24+ Hours)",
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Escalation – Psychometric Assessment</title>
</head>

<body style="margin:0;padding:0;font-family:Arial,sans-serif;background:#f5f5f5;">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:80px 20px;">
<tr>
<td align="center">

<table width="800" style="max-width:800px;background:#ffffff;">
  
  <!-- Header -->
  <tr>
    <td style="padding:20px;">
      <div style="background:#7f1d1d;border-radius:8px;padding:20px 30px;">
        <h1 style="margin:0;color:#fff;font-size:18px;">
          ⚠️ Escalation: Psychometric Assessment Request
        </h1>
        <p style="margin:4px 0 0;color:#fca5a5;font-size:12px;">
          HR has not acknowledged this request within 24 hours
        </p>
      </div>
    </td>
  </tr>

  <!-- Job Details -->
  <tr>
    <td style="padding:0 20px 20px;">
      <div style="border:2px solid #7f1d1d;border-radius:8px;padding:20px;">
        <h3 style="margin:0 0 12px;color:#7f1d1d;font-size:14px;border-bottom:1px solid #7f1d1d;">
          Job Details
        </h3>
        <div style="background:#6b7280;color:#fff;padding:15px;border-radius:6px;">
  ${
    data.jobFunction === "Others" && data.otherJobFunction
      ? `${data.jobFunction} – ${data.otherJobFunction}`
      : data.jobFunction
  }
</div>
      </div>
    </td>
  </tr>

  <!-- Client Details -->
  <tr>
    <td style="padding:0 20px 20px;">
      <div style="border:2px solid #7f1d1d;border-radius:8px;padding:20px;">
        <h3 style="margin:0 0 12px;color:#7f1d1d;font-size:14px;border-bottom:1px solid #7f1d1d;">
          Client Details
        </h3>

        ${[
          ["Client Name", data.clientName],
          ["Company Name", data.companyName],
          ["Designation", data.designation],
          ["Location", data.location],
          ["Contact Number", data.contactNumber],
          ["Email", data.email],
          ["No. of Employees", data.numberOfEmployees],
        ]
          .map(
            ([label, value]) => `
          <p style="font-size:14px;margin:8px 0;">
            <strong style="display:inline-block;width:160px;">${label}:</strong>
            <span style="color:#666;">${value}</span>
          </p>`
          )
          .join("")}
      </div>
    </td>
  </tr>

  <!-- Candidate Details -->
  <tr>
    <td style="padding:0 20px 20px;">
      <div style="border:2px solid #7f1d1d;border-radius:8px;padding:20px;">
        <h3 style="margin:0 0 12px;color:#7f1d1d;font-size:14px;border-bottom:1px solid #7f1d1d;">
          Candidate Details
        </h3>
        <div style="background:#7f1d1d;color:#fff;padding:15px;border-radius:6px;">
          ${data.candidateEmails}
        </div>
      </div>
    </td>
  </tr>

  <!-- Attachment -->
  <tr>
    <td style="padding:0 20px 10px;">
      <div style="border:2px dashed #7f1d1d;border-radius:8px;padding:20px;">
        <strong>Job Description Attached</strong><br/>
        <span style="display:inline-block;margin-top:10px;background:#6b7280;color:#fff;padding:10px 14px;border-radius:6px;">
          ${data.jdFileName}
        </span>
      </div>
    </td>
  </tr>

  <!-- Footer -->
  <tr>
    <td style="padding:0 20px 20px;color:#b91c1c;font-size:12px;">
      ⏰ Request created on
      <strong>
  ${new Date(data.createdAt).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  })}
</strong>
<br/>
      Immediate attention required.
    </td>
  </tr>

</table>

</td>
</tr>
</table>
</body>
</html>
    `,
    attachments: [
      {
        filename: data.jdFileName,
        content: data.jdFileBuffer,
      },
    ],
  });
}
