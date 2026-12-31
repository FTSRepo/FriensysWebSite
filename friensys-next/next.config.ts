import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The Docker build sets this to get a self-contained server.
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  turbopack: {},
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920],
  },
  redirects: async () => [
    { source: "/product/schoolErp", destination: "/school-erp", permanent: true },
    { source: "/product/schoolApp", destination: "/products/school-app", permanent: true },
    { source: "/product/escalation", destination: "/products/escalation", permanent: true },
    { source: "/product/ODSAS", destination: "/products/odsas", permanent: true },
    { source: "/product/customerLoyalty", destination: "/products/customer-loyalty", permanent: true },
    { source: "/product/marketplace", destination: "/products/marketplace", permanent: true },
    { source: "/product/collegeErp", destination: "/products/college-erp", permanent: true },
    { source: "/product", destination: "/products", permanent: true },
    { source: "/privacyPolicy", destination: "/legal/privacy-policy", permanent: true },
    { source: "/cancellationPolicy", destination: "/legal/cancellation-policy", permanent: true },
    { source: "/underDevelopment", destination: "/", permanent: true },
    { source: "/services/services", destination: "/services", permanent: true },
    { source: "/services/cloudSolutions", destination: "/services", permanent: false },
    { source: "/services/itConsulting", destination: "/services", permanent: false },
    { source: "/services/softwareDevelopment", destination: "/services", permanent: false },
    { source: "/services/softwareProduct", destination: "/services", permanent: false },
    { source: "/apply", destination: "/careers", permanent: true },
  ],
};

export default nextConfig;
