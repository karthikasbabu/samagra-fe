
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { psychometricHrEmailTemplate } from "@/lib/emails/psychometricHrEmailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY);

// In-memory idempotency: only send one email per order_id (handles Cashfree retries/duplicates)
const MAX_RECENT_ORDER_IDS = 2000;
const recentProcessedOrderIds = new Set();

function markOrderProcessed(orderId) {
  recentProcessedOrderIds.add(orderId);
  if (recentProcessedOrderIds.size > MAX_RECENT_ORDER_IDS) {
    const toRemove = Math.floor(MAX_RECENT_ORDER_IDS / 2);
    const it = recentProcessedOrderIds.values();
    for (let i = 0; i < toRemove; i++) {
      const v = it.next().value;
      if (v != null) recentProcessedOrderIds.delete(v);
    }
  }
}

export async function POST(req) {
  try {
    const body = await req.json();

    if (
      body.type !== "PAYMENT_SUCCESS_WEBHOOK" &&
      body.event_type !== "PAYMENT_SUCCESS"
    ) {
      return NextResponse.json({ status: "ignored" });
    }

    const orderId =
      body.data?.order?.order_id || body.data?.order_id;

    console.log("[Cashfree Webhook] Payment success, orderId:", orderId);

    if (!orderId) {
      console.error("[Cashfree Webhook] No order_id in body");
      return NextResponse.json({ status: "no order id" });
    }

    // Idempotency: skip if we already sent email for this order (prevents 2 emails on duplicate webhook)
    if (recentProcessedOrderIds.has(orderId)) {
      console.log("[Cashfree Webhook] Already processed this order_id, skipping:", orderId);
      return NextResponse.json({ status: "already processed" });
    }

    /* ========= FETCH STRAPI RECORD ========= */
    const findRes = await fetch(
      `${process.env.STRAPI_URL}/api/psychometric-requests?filters[order_id][$eq]=${orderId}&populate=jd_file`,
      {
        headers: {
          Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
        },
      }
    );

    const findData = await findRes.json();
    if (!findData.data?.length) {
      console.error("[Cashfree Webhook] No psychometric request for orderId:", orderId);
      return NextResponse.json({ status: "record not found" });
    }

    const record = findData.data[0];
    const recordId = record?.id ?? record?.documentId;
    const attrs = record?.attributes ?? record;
    console.log("[Cashfree Webhook] Record found:", { recordId, jd_file_keys: attrs?.jd_file ? Object.keys(attrs.jd_file) : "none" });
    if (!recordId) {
      console.error("Webhook: missing record id/documentId", record);
      return NextResponse.json({ status: "invalid record" }, { status: 500 });
    }

    /* ========= UPDATE + LOCK ========= */
    // If Strapi record already marked as processed, avoid duplicate emails.
    if (attrs?.webhook_processed) {
      return NextResponse.json({ status: "already processed" });
    }

    const updatePayload = {
      data: {
        payment_status: "paid",
        request_status: "submitted",
        webhook_processed: true,
      },
    };

    let updateRes = await fetch(
      `${process.env.STRAPI_URL}/api/psychometric-requests/${recordId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
        },
        body: JSON.stringify(updatePayload),
      }
    );

    // Fallback: if Strapi uses documentId and the first id fails, retry once.
    if (!updateRes.ok && record?.documentId && record?.documentId !== recordId) {
      updateRes = await fetch(
        `${process.env.STRAPI_URL}/api/psychometric-requests/${record.documentId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
          },
          body: JSON.stringify(updatePayload),
        }
      );
    }

    if (!updateRes.ok) {
      const errText = await updateRes.text().catch(() => "");
      console.error("[Cashfree Webhook] Failed to update Strapi:", updateRes.status, errText);
      return NextResponse.json({ status: "update failed" }, { status: 500 });
    }

    // Mark as processed so duplicate webhook deliveries don't send a second email
    markOrderProcessed(orderId);
    
    /* ========= FETCH JD PDF AND BUILD ATTACHMENT ========= */
    const attachments = [];
    let jdFileUrl = null;
    let jdFileName = "JobDescription.pdf";

    const jdFileRelation = attrs?.jd_file;
    const jdData = jdFileRelation?.data ?? jdFileRelation;
    const jdAttrs = jdData?.attributes ?? jdData;
    const jdId = jdData?.id ?? jdFileRelation;
    const jdDocumentId = jdData?.documentId ?? jdAttrs?.documentId;

    console.log("[Cashfree Webhook] jd_file raw (for debugging):", JSON.stringify(jdFileRelation)?.slice(0, 400));

    if (!jdData && jdFileRelation != null) {
      console.error("[Cashfree Webhook] jd_file present but no jdData. Relation:", typeof jdFileRelation, JSON.stringify(jdFileRelation)?.slice(0, 200));
    }

    if (!jdData) {
      console.error("[Cashfree Webhook] jd_file missing on record.");
    } else {
      let pdfUrl = (jdAttrs?.url || jdData?.url)
        ? ((jdAttrs?.url || jdData?.url).startsWith("http") ? (jdAttrs?.url || jdData?.url) : `${process.env.STRAPI_URL}${jdAttrs?.url || jdData?.url}`)
        : null;
      if (jdAttrs?.name || jdData?.name) jdFileName = jdAttrs?.name || jdData?.name;

      if (!pdfUrl && (jdId != null || jdDocumentId != null)) {
        const idToTry = jdId != null ? jdId : jdDocumentId;
        console.log("[Cashfree Webhook] Fetching media by id/documentId:", idToTry);
        const mediaRes = await fetch(
          `${process.env.STRAPI_URL}/api/upload/files/${idToTry}`,
          { headers: { Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}` } }
        );
        if (mediaRes.ok) {
          const media = await mediaRes.json();
          pdfUrl = media.url?.startsWith("http") ? media.url : `${process.env.STRAPI_URL}${media.url}`;
          jdFileName = media.name || jdFileName;
        } else {
          console.error("[Cashfree Webhook] Failed to fetch media by id:", mediaRes.status, (await mediaRes.text())?.slice(0, 150));
        }
      }

      jdFileUrl = pdfUrl;

      if (pdfUrl) {
        const pdfRes = await fetch(pdfUrl, {
          headers: { Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}` },
        });
        if (pdfRes.ok) {
          const buffer = Buffer.from(await pdfRes.arrayBuffer());
          attachments.push({
            filename: jdFileName,
            content: buffer.toString("base64"),
            encoding: "base64",
            contentType: "application/pdf",
          });
          console.log("[Cashfree Webhook] PDF attachment ready:", { filename: jdFileName, sizeBytes: buffer.length, url: pdfUrl });
        } else {
          console.error("[Cashfree Webhook] Failed to fetch PDF from Strapi:", pdfRes.status, pdfRes.statusText, "url:", pdfUrl);
        }
      } else {
        console.error("[Cashfree Webhook] Could not resolve PDF URL. jdData:", JSON.stringify(jdData)?.slice(0, 300));
      }
    }

    const fromEmail = process.env.RESEND_FROM_EMAIL;
    const adminEmails = process.env.PSYCHOMETRIC_ADMIN_EMAIL;
    if (!fromEmail || !adminEmails) {
      console.error("[Cashfree Webhook] Missing RESEND_FROM_EMAIL or PSYCHOMETRIC_ADMIN_EMAIL");
      throw new Error("Missing RESEND_FROM_EMAIL or PSYCHOMETRIC_ADMIN_EMAIL");
    }

    console.log("[Cashfree Webhook] Sending email:", {
      to: adminEmails.split(",").map((e) => e.trim()),
      attachmentCount: attachments.length,
      attachmentSize: attachments[0]?.content?.length ?? 0,
      jdFileUrl: jdFileUrl || "(none)",
    });

    const emailResult = await resend.emails.send({
      from: fromEmail,
      to: adminEmails.split(",").map((e) => e.trim()).filter(Boolean),
      subject: "New Paid Psychometric Assessment Request",
      html: psychometricHrEmailTemplate({
        jobFunction: attrs?.job_function,
        otherJobFunction: attrs?.other_job_function,
        clientName: attrs?.client_name,
        companyName: attrs?.company_name,
        designation: attrs?.designation,
        location: attrs?.location,
        contactNumber: attrs?.contact_number,
        email: attrs?.email,
        numberOfEmployees: attrs?.number_of_employees,
        candidateEmails: attrs?.candidate_emails || [],
        jdFileName,
        jdFileUrl,
      }),
      attachments,
    });

    if (emailResult.error) {
      console.error("[Cashfree Webhook] Resend error:", emailResult.error);
      throw new Error("Email send failed: " + emailResult.error.message);
    }

    console.log("[Cashfree Webhook] Email sent, id:", emailResult.data?.id);
    return NextResponse.json({ status: "processed" });

  } catch (err) {
    console.error("[Cashfree Webhook] Error:", err?.message || err);
    if (err?.stack) console.error("[Cashfree Webhook] Stack:", err.stack);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
