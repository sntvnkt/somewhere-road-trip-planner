import type { NextConfig } from 'next';

// GitHub Actions supplies the repository path for project sites. Leave it empty
// for local development or a user/organisation site hosted at the domain root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const config: NextConfig = { output: 'export', basePath, images: { unoptimized: true } };
export default config;
