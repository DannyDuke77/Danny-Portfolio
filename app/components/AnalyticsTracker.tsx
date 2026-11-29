"use client";

import { Analytics } from "@vercel/analytics/next";

export default function AnalyticsTracker() {
  return (
    <Analytics
      beforeSend={(event) => {
        if (localStorage.getItem("ignore_analytics") === "true") {
          return null;
        }

        return event;
      }}
    />
  );
}