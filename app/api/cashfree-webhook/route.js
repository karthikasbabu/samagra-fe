import { NextResponse } from "next/server";
import { Resend } from "resend";
import { psychometricHrEmailTemplate } from "@/lib/emails/psychometricHrEmailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY);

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

    if (!orderId) {
      return NextResponse.json({ status: "no order id" });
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
      return NextResponse.json({ status: "record not found" });
    }

    const record = findData.data[0];
    // Strapi v4 usually returns { id, attributes }, while v5 can return documentId.
    const recordId = record?.id ?? record?.documentId;
    const attrs = record?.attributes ?? record;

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
      console.error("Webhook: failed to update Strapi record", {
        status: updateRes.status,
        errText,
      });
      return NextResponse.json({ status: "update failed" }, { status: 500 });
    }

    /* ========= BUILD JD FILE LINK (no attachment – link only) ========= */
    const jdData = attrs?.jd_file?.data;
    let jdFileUrl = null;
    let jdFileName = "JobDescription.pdf";

    if (jdData) {
      if (jdData.attributes?.url) {
        jdFileUrl = jdData.attributes.url.startsWith("http")
          ? jdData.attributes.url
          : `${process.env.STRAPI_URL}${jdData.attributes.url}`;
        jdFileName = jdData.attributes?.name || jdFileName;
      } else {
        const jdFileId = jdData.id || attrs?.jd_file?.data?.id || attrs?.jd_file;
        if (jdFileId) {
          const mediaRes = await fetch(
            `${process.env.STRAPI_URL}/api/upload/files/${jdFileId}`,
            {
              headers: {
                Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
              },
            }
          );
          if (mediaRes.ok) {
            const mediaData = await mediaRes.json();
            jdFileUrl = mediaData.url?.startsWith("http")
              ? mediaData.url
              : `${process.env.STRAPI_URL}${mediaData.url}`;
            jdFileName = mediaData.name || jdFileName;
          }
        }
      }
    }

    /* ========= SEND EMAIL (link to JD, no attachment) ========= */
    const fromEmail = process.env.RESEND_FROM_EMAIL;
    const adminEmails = process.env.PSYCHOMETRIC_ADMIN_EMAIL;
    if (!fromEmail || !adminEmails) {
      throw new Error("Missing RESEND_FROM_EMAIL or PSYCHOMETRIC_ADMIN_EMAIL");
    }

    await resend.emails.send({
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
    });

    return NextResponse.json({ status: "processed" });

  } catch (err) {
    console.error("Webhook error:", err);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
