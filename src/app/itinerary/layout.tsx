import type { Metadata, Viewport } from "next";
import PwaRegister from "@/components/itinerary/PwaRegister";

export const viewport: Viewport = {
  themeColor: "#234F3E",
};

export const metadata: Metadata = {
  title: "China 2027 - Trip Itinerary",
  description: "Personal China and Thailand travel itinerary (Jan 12 - Feb 1, 2027).",
  manifest: "/itinerary/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "China 2027",
  },
  icons: {
    icon: [
      { url: "/itinerary/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/itinerary/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/itinerary/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function ItineraryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className="itinerary-root min-h-dvh bg-[var(--it-bg)] text-[var(--it-ink)] selection:bg-[var(--it-accent)] selection:text-[var(--it-accent-fg)]"
      style={{ fontFamily: "var(--font-dmsans), var(--font-jakarta), sans-serif" }}
    >
      <PwaRegister />
      {children}
    </div>
  );
}
