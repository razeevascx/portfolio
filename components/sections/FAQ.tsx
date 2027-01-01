import { TechStack } from "./About";
import Contact, { EnquiryCards } from "./Contact";
import BookingCards from "./contact/BookingCards";
import TimeZone from "./contact/TimeZone";
import Service from "./Service";
import { Plus } from "lucide-react";

type Question = {
  question: string;
  answer: React.ReactNode;
};

const services = {
  question: "What services do you provide?",
  answer: <Service />,
};

const techStack = {
  question: "What tech stack do you use?",
  answer: <TechStack />,
};

const contactQuestions = [
  {
    question: "How can I contact you?",
    answer: <Contact />,
  },
  {
    question: "Where are you based, and do you work remotely?",
    answer: <TimeZone />,
  },
  {
    question: "How can I book a project call?",
    answer: <BookingCards />,
  },
  {
    question: "What should I include in a project enquiry?",
    answer: <EnquiryCards />,
  },
];

export default function FAQ() {
  const questions: Question[] = [services, techStack, ...contactQuestions];
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-6xl scroll-mt-20 px-5">
      <h2 id="faq-title" className="mb-7 text-3xl font-bold tracking-tight text-foreground md:mb-10 md:text-5xl">
        Frequently asked questions
      </h2>
      <div className="mx-auto max-w-4xl divide-y divide-border border-y border-border">
        {questions.map(({ question, answer }) => (
          <details key={question} className="group/faq">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium transition-colors hover:text-primary focus-visible:outline-primary md:py-7 md:text-xl [&::-webkit-details-marker]:hidden">
              {question}
              <Plus aria-hidden className="size-5 shrink-0 text-muted-foreground group-open/faq:rotate-45 group-open/faq:text-primary motion-safe:transition-transform" />
            </summary>
            <div className="pb-6">{answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
