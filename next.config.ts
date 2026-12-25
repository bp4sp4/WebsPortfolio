import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // AVIF 를 먼저 내려준다. 같은 용량에서 화면 속 글자가 WebP 보다 또렷하다
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 92] },
};

export default nextConfig;
