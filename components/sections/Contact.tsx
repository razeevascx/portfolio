import { CalendarDays, Target } from "lucide-react";

const card = "min-w-0 rounded-md border border-border bg-background p-5 transition-colors hover:border-primary md:p-6";
const grid = "grid gap-4 md:grid-cols-2 md:gap-5";
const heading = "mb-2 flex items-center gap-3 text-xl font-semibold text-foreground";

export default function Contact() {
  const details = {
    name: "Rajeev Puri",
    email: "contact@razeev.com",
    title: "Software Engineer",
    website: "https://razeev.com",
  };

  return (
    <div
      className="rounded-md border-2 border-dashed border-slate-700/50 p-4 font-mono text-sm transition-colors hover:border-primary md:p-6"
    >
      <span className="text-muted-foreground">{"// Contact Information"}</span>
      <pre className="font-bold whitespace-pre-wrap wrap-anywhere text-primary md:text-lg">
        <code>{JSON.stringify(details, null, 2)}</code>
      </pre>
    </div>
  );
}

export function EnquiryCards() {
  return (
    <div className={grid}>
      <div className={card}>
        <h3 className={heading}>
          <Target aria-hidden className="size-5 text-primary" /> Project goals
        </h3>
        <p className="leading-relaxed text-muted-foreground">
          Email{" "}
          <a href="mailto:contact@razeev.com" className="wrap-anywhere text-foreground underline underline-offset-4 hover:text-primary">
            contact@razeev.com
          </a>{" "}
          with what you’re building, who it’s for, and where you need help.
        </p>
      </div>
      <div className={card}>
        <h3 className={heading}>
          <CalendarDays aria-hidden className="size-5 text-primary" /> Timeline and budget
        </h3>
        <p className="leading-relaxed text-muted-foreground">
          If you have a launch date or budget range in mind, include those too.
        </p>
      </div>
    </div>
  );
}
