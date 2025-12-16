import type { NextConfig } from "next";

/**const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: `
      default-src 'self';
      script-src 'self' 'unsafe-inline' 'unsafe-eval'
        https://cdn.jsdelivr.net
        https://sdk.cashfree.com
        https://www.google.com
        https://maps.googleapis.com
        https://www.gstatic.com;
      style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
      img-src 'self' data: https:;
      media-src 'self' https://admin-samagra.nerdience.com;
      connect-src 'self'
        https://n8n.samagralearning.com
        https://admin-samagra.nerdience.com
        https://sdk.cashfree.com
        https://sandbox.cashfree.com
        https://api.cashfree.com
        https://www.google.com
        https://maps.googleapis.com;
      font-src 'self' https://fonts.gstatic.com;
      frame-src
        https://sdk.cashfree.com
        https://www.google.com
        https://maps.google.com
        https://www.gstatic.com;
      frame-ancestors 'none';
    `.replace(/\n/g, ""),
  },
];**/



const nextConfig: NextConfig = {
   images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
    ],
  },

   /**async headers() {
    return [
      {
        source: "/(.*)", // apply to all routes
      headers: securityHeaders,
      },
    ];
  }**/
};




export default nextConfig;
