/** @type {import('next').NextConfig} */
const host = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname : "example.supabase.co";
const nextConfig = { images: { remotePatterns: [ { protocol: 'https', hostname: host } ] } };
module.exports = nextConfig;
