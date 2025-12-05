export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;
   const services = [
    "samagra-elh",
    "business-360",
    "EEP",
    "PMP",
  ];

   const serviceUrls = services.map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [
    { url: `${baseUrl}/`, lastModified: new Date() },
    { url: `${baseUrl}/about`, lastModified: new Date() },
    { url: `${baseUrl}/services`, lastModified: new Date() },
    { url: `${baseUrl}/space`, lastModified: new Date() },
    { url: `${baseUrl}/contact`, lastModified: new Date() },
    { url: `${baseUrl}/gallery`, lastModified: new Date() },
    { url: `${baseUrl}/blog`, lastModified: new Date() },
    { url: `${baseUrl}/webinar`, lastModified: new Date() },
    { url: `${baseUrl}/books`, lastModified: new Date() },
    { url: `${baseUrl}/PrivacyPolicy`, lastModified: new Date() },
    { url: `${baseUrl}/TermsAndConditions`, lastModified: new Date() },
    ...serviceUrls,
  ];
}
