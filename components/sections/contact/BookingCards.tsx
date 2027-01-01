"use client";

import * as motion from "motion/react-client";
import { Clock, ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import { bookingOptions, calUsername } from "@/lib/cal";

export default function BookingCards() {
  useEffect(() => {
    // Initialize Cal API for each booking option
    Promise.all(
      bookingOptions.map(async (option) => {
        const cal = await getCalApi({ namespace: option.duration });
        cal("ui", {
          hideEventTypeDetails: false,
          layout: "month_view",
        });
      })
    ).catch(console.error);
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {bookingOptions.map((option, idx) => (
          <motion.div
            key={option.duration}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col rounded-md border border-border bg-background p-5 md:p-6"
          >
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Clock aria-hidden className="size-4 text-primary" />
              {option.durationDisplay} · Online
            </div>
            <h4 className="mt-3 text-xl font-semibold leading-tight tracking-tight md:text-2xl">
              {option.title}
            </h4>
            <p className="mt-2 mb-5 text-base leading-relaxed text-muted-foreground">
              {option.description}
            </p>
            <button
              onClickCapture={(event) => {
                const theme = document.documentElement.classList.contains("dark") ? "dark" : "light";
                event.currentTarget.dataset.calConfig = JSON.stringify({
                  layout: "month_view", useSlotsViewOnSmallScreen: "true", theme,
                });
              }}
              data-cal-namespace={option.duration}
              data-cal-link={`${calUsername}/${option.duration}`}
              aria-label={`Book a ${option.durationDisplay} ${option.title.toLowerCase()}`}
              className="mt-auto inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 self-start rounded-md bg-foreground px-5 text-sm font-semibold text-background transition-opacity hover:opacity-85 focus-visible:outline-primary"
            >
              Book now
              <ArrowRight aria-hidden className="size-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </>
  );
}
