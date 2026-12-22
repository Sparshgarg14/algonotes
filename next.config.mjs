/** @type {import('next').NextConfig} */
const nextConfig = {
  // Some pages read /content at request time. Next.js cannot always detect that,
  // so ship the files with the Vercel functions explicitly. Do not remove.
  outputFileTracingIncludes: {
    "/**": ["./content/**/*.mdx"],
  },
};

export default nextConfig;
