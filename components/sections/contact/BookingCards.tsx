"use client";

import RevealCard from "@/components/cards/RevealCard";
import { Clock, ArrowRight } from "lucide-react";
import { useCalendar } from "@/hooks/use-calendar";
import { bookingOptions, calUsername } from "@/lib/cal";

export default function BookingCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
      {bookingOptions.map((option, idx) => (
        <RevealCard
          key={option.duration}
          delay={idx * 200}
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
          <BookingButton option={option} />
        </RevealCard>
      ))}
    </div>
  );
}

function BookingButton({ option }: { option: (typeof bookingOptions)[number] }) {
  const { opening, openCalendar } = useCalendar(
    `${calUsername}/${option.duration}`,
    option.duration,
  );

  return (
    <button
      type="button"
      onClick={openCalendar}
      disabled={opening}
      aria-busy={opening}
      aria-haspopup="dialog"
      aria-label={`Book a ${option.durationDisplay} ${option.title.toLowerCase()}`}
      className="mt-auto inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 self-start rounded-md bg-foreground px-5 text-sm font-semibold text-background transition-opacity hover:opacity-85 focus-visible:outline-primary"
    >
      Book now
      <ArrowRight aria-hidden className="size-4" />
    </button>
  );
}
