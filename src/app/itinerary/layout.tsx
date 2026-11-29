import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "China 2027 - Trip Itinerary",
  description: "Personal China and Thailand travel itinerary (Jan 12 - Feb 1, 2027).",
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
      style={{ fontFamily: "var(--font-jakarta), var(--font-dmsans), sans-serif" }}
    >
      {children}
    </div>
  );
}
