"use client";

import { useState, type MouseEvent } from "react";
import { calUsername } from "@/lib/cal";

export default function CalBookingButton() {
  const [opening, setOpening] = useState(false);
  const calLink = calUsername;
  const bookingUrl = `https://cal.com/${calLink}`;

  async function openCalendar(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (opening) return;
    setOpening(true);
    try {
      const { getCalApi } = await import("@calcom/embed-react");
      const cal = await getCalApi({ namespace: "footer-booking" });
      cal("modal", {
        calLink,
        config: { layout: "month_view", theme: document.documentElement.classList.contains("dark") ? "dark" : "light", useSlotsViewOnSmallScreen: "true" },
      });
    } catch {
      window.location.assign(bookingUrl);
    } finally {
      setOpening(false);
    }
  }

  return (
    <a
      href={bookingUrl}
      onClick={openCalendar}
      aria-busy={opening}
      aria-haspopup="dialog"
      className="inline-flex min-h-11 items-center justify-center border border-foreground bg-foreground px-5 py-2.5 text-base font-medium leading-6 text-background transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {opening ? "Opening…" : "Book a call"}
    </a>
  );
}
