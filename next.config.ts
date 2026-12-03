import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  allowedDevOrigins: ["d-16.tail16190b.ts.net"],
  /* config options here */
};

export default withNextIntl(nextConfig);
