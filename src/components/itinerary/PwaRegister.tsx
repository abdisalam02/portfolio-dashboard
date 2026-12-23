"use client";

import { useEffect } from "react";

/**
 * Registers the /itinerary service worker in production only so dev HMR stays clean.
 */
export default function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/itinerary/sw.js", { scope: "/itinerary" })
      .catch(() => {
        // Ignore registration errors in restricted webviews
      });
  }, []);

  return null;
}
