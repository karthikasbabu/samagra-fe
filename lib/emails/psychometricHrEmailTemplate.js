export function psychometricHrEmailTemplate({
  jobFunction,
  otherJobFunction,
  clientName,
  companyName,
  designation,
  location,
  contactNumber,
  email,
  numberOfEmployees,
  candidateEmails,
  jdFileName,
  jdFileUrl,
}) {
  const jdLinkHtml = jdFileUrl
    ? `<a href="${jdFileUrl}" target="_blank" style="color:#1a1a5e;font-weight:bold;text-decoration:underline;">Download Job Description (PDF)</a>`
    : (jdFileName ? `<span style="background:#6b7280;color:#fff;padding:8px 12px;border-radius:6px;">${jdFileName}</span>` : "");

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>New Psychometric Assessment Request</title>
</head>

<body style="margin:0;padding:0;font-family:Arial,sans-serif;background-color:#f5f5f5;">
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f5f5;padding:100px 20px;">
<tr>
<td align="center">

<table width="800" style="max-width:800px;background:#ffffff;">
  
  <tr>
    <td style="padding:20px;">
      <div style="background:#1a1a5e;border-radius:8px;padding:20px 30px;">
        <h1 style="margin:0;color:#fff;font-size:18px;">
          New Psychometric Assessment Request
        </h1>
        <p style="margin:4px 0 0;color:#b8b8d4;font-size:12px;">
          Payment confirmed – details below
        </p>
      </div>
    </td>
  </tr>

  <tr>
    <td style="padding:0 20px 20px;">
      <div style="border:2px solid #1a1a5e;border-radius:8px;padding:20px;">
        <h3 style="margin:0 0 12px;color:#1a1a5e;font-size:14px;">
          Job Details
        </h3>
        <div style="background:#6b7280;color:#fff;padding:15px;border-radius:6px;">
          ${
            jobFunction === "Others"
              ? `Others – ${otherJobFunction || "Not specified"}`
              : jobFunction
          }
        </div>
      </div>
    </td>
  </tr>

  <tr>
    <td style="padding:0 20px 20px;">
      <div style="border:2px solid #1a1a5e;border-radius:8px;padding:20px;">
        <h3 style="margin:0 0 12px;color:#1a1a5e;font-size:14px;">
          Client Details
        </h3>
        ${[
          ["Client Name", clientName],
          ["Company Name", companyName],
          ["Designation", designation],
          ["Location", location],
          ["Contact Number", contactNumber],
          ["Email", email],
          ["No. of Employees", numberOfEmployees],
        ]
          .map(
            ([label, value]) => `
            <p style="margin:6px 0;">
              <strong>${label}:</strong> ${value}
            </p>`
          )
          .join("")}
      </div>
    </td>
  </tr>

  <tr>
    <td style="padding:0 20px 20px;">
      <div style="border:2px solid #1a1a5e;border-radius:8px;padding:20px;">
        <h3 style="margin:0 0 12px;color:#1a1a5e;font-size:14px;">
          Candidate Emails
        </h3>
        <div style="background:#1a1a5e;color:#fff;padding:15px;border-radius:6px;">
          ${candidateEmails.map(e => `<div>• ${e}</div>`).join("")}
        </div>
      </div>
    </td>
  </tr>

  <tr>
    <td style="padding:0 20px 10px;">
      <div style="border:2px dashed #1a1a5e;border-radius:8px;padding:20px;">
        <strong>Job Description</strong><br/>
        <span style="margin-top:10px;display:inline-block;">
          ${jdLinkHtml}
        </span>
      </div>
    </td>
  </tr>

  <tr>
    <td style="padding:0 20px 20px;color:#e74c3c;font-size:12px;">
      *Please acknowledge this request within 24 hours
    </td>
  </tr>

</table>

</td>
</tr>
</table>
</body>
</html>
`;
}
