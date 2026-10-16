"use client";

import { useState, type MouseEvent } from "react";

const bookingUrl = "https://cal.com/razeev/15min";

export default function CalBookingButton() {
  const [opening, setOpening] = useState(false);

  async function openCalendar(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (opening) return;
    setOpening(true);
    try {
      const { getCalApi } = await import("@calcom/embed-react");
      const cal = await getCalApi({ namespace: "footer-booking" });
      cal("modal", {
        calLink: "razeev/15min",
        config: { layout: "month_view", theme: "dark" },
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
      className="inline-flex min-h-11 items-center justify-center border border-zinc-100 bg-zinc-100 px-5 py-2.5 text-base font-medium leading-6 text-zinc-950 transition-colors hover:border-white hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {opening ? "Opening…" : "Book a call"}
    </a>
  );
}
