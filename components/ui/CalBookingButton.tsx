"use client";

import { useCalendar } from "@/hooks/use-calendar";
import { calUsername } from "@/lib/cal";

export default function CalBookingButton() {
  const { opening, bookingUrl, openCalendar } = useCalendar(calUsername, "footer-booking");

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
