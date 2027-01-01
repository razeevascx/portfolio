"use client";

import { useState, type MouseEvent } from "react";

export function useCalendar(calLink: string, namespace: string) {
  const [opening, setOpening] = useState(false);
  const bookingUrl = `https://cal.com/${calLink}`;

  async function openCalendar(event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) {
    if (
      event.currentTarget instanceof HTMLAnchorElement &&
      (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    ) return;
    event.preventDefault();
    if (opening) return;
    setOpening(true);
    try {
      const { getCalApi } = await import("@calcom/embed-react");
      const cal = await getCalApi({ namespace });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
      cal("modal", {
        calLink,
        config: {
          layout: "month_view",
          theme: document.documentElement.classList.contains("dark") ? "dark" : "light",
          useSlotsViewOnSmallScreen: "true",
        },
      });
    } catch {
      window.location.assign(bookingUrl);
    } finally {
      setOpening(false);
    }
  }

  return { opening, bookingUrl, openCalendar };
}
