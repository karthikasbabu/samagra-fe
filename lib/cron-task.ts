import { sendVPEmail } from "@/lib/resend";

const STRAPI_URL = process.env.STRAPI_URL!;
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN!;

export async function runCronTask() {
  console.log("⏰ Cron task started");

  // after 24 hours
  //const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
const SLA_MINUTES = 10;          // 🔥 TESTING SLA
const CRON_INTERVAL_MINUTES = 1; // cron runs every minute

const now = Date.now();

const upperBound = new Date(
  now - SLA_MINUTES * 60 * 1000
).toISOString();

const lowerBound = new Date(
  now - (SLA_MINUTES * 60 * 1000 + CRON_INTERVAL_MINUTES * 60 * 1000)
).toISOString();

console.log("⏱ Escalation window:", lowerBound, "→", upperBound);




const url =
  `${STRAPI_URL}/api/psychometric-requests?` +
  `populate=jd_file&` +
  `filters[acknowledged_at][$null]=true&` +
  `filters[request_status][$eq]=submitted&` +
   `filters[createdAt][$gt]=${lowerBound}&` +
  `filters[createdAt][$lte]=${upperBound}`+
  `filters[vp_notified_at][$null]=true`;


  console.log("📡 Strapi URL:", url);

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${STRAPI_TOKEN}`,
    },
  });

  console.log("📡 Strapi response status:", res.status);

  const data = await res.json();
  const requests = data.data || [];

  console.log("📊 Fetched requests count:", requests.length);

  for (const request of requests) {
    console.log("📄 Processing request ID:", request.id);

    const jdFile = request.jd_file;

    if (!jdFile || !jdFile.url) {
      console.error("❌ JD file missing for request", request.id);
      continue;
    }

    // 🔗 Build absolute file URL
    const jdFileUrl = `${STRAPI_URL}${jdFile.url}`;

    const jdResponse = await fetch(jdFileUrl);
    const jdBuffer = Buffer.from(await jdResponse.arrayBuffer());

    console.log("📎 JD file size:", jdBuffer.length);

    await sendVPEmail({
      jobFunction: request.job_function,
      otherJobFunction: request.other_job_function || null, // Handle "Others" case
      clientName: request.client_name,
      companyName: request.company_name,
      designation: request.designation,
      location: request.location,
      contactNumber: request.contact_number,
      email: request.email,
      numberOfEmployees: request.number_of_employees,
      candidateEmails: Array.isArray(request.candidate_emails)
        ? request.candidate_emails.join(", ")
        : request.candidate_emails,
      createdAt: request.createdAt,

      jdFileName: jdFile.name,
      jdFileBuffer: jdBuffer,
    });

    // ✅ Mark VP notified
    await fetch(
      `${STRAPI_URL}/api/psychometric-requests/${request.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${STRAPI_TOKEN}`,
        },
        body: JSON.stringify({
          data: {
            vp_notified_at: new Date().toISOString(),
          },
        }),
      }
    );
  }

  console.log(`✅ VP notified for ${requests.length} requests`);
}
