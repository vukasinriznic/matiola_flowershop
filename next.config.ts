import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF pre WebP-a: 20–30% manje za isti kvalitet. next/image sam bira
    // format koji brauzer podržava (fallback na WebP, pa JPEG).
    formats: ["image/avif", "image/webp"],
    // Next 16 podrazumevano dozvoljava samo kvalitet 75; 90 je za fotografije
    // buketa (oštrije, manje kompresije preko već kompresovanih WhatsApp fotki).
    qualities: [75, 90],
  },
};

export default nextConfig;
