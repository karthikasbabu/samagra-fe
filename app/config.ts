export function getAssessmentUrl() {
  if (typeof window === "undefined") return "";

  const host = window.location.hostname.toLowerCase();

  // Production domain
  if (
    host === "samagralearning.com" ||
    host === "www.samagralearning.com"
  ) {
    return "https://www.samagralearning.com/sme-tool/";
  }

  // Everything else → beta (localhost, staging, beta domain, etc)
  return "https://beta-samagra.nerdience.com/sme-tool/";
}
