"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

const OPT_OUT_KEY = "va-disable";

/** Opening `/?notrack` once stops this browser from being counted; `/?track` undoes it. */
function skipOwnVisits(event: BeforeSendEvent) {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.has("notrack")) localStorage.setItem(OPT_OUT_KEY, "1");
    if (params.has("track")) localStorage.removeItem(OPT_OUT_KEY);
    return localStorage.getItem(OPT_OUT_KEY) ? null : event;
  } catch {
    return event;
  }
}

export function VisitCounter() {
  return <Analytics beforeSend={skipOwnVisits} />;
}
