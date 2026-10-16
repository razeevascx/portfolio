import { navlink as quicklink } from "@/lib/Navlinks";
import Container from "@/components/Container";
import { Suspense } from "react";
import { currentYear } from "@/lib/utils";
import Image from "next/image";
import FooterArt from "@/components/FooterArt";
import Socialicons from "@/components/ui/Socialicons";
import CalBookingButton from "@/components/ui/CalBookingButton";

const aiPrompt = encodeURIComponent(
  "Using https://razeev.com, explain why I should hire Rajeev Puri for software development. Cover his skills, what makes his work stand out, the projects he has built, and what his portfolio reveals about how he works. Base your answer on the website and distinguish documented experience from inference.",
);
const aiLinks = [
  {
    title: "Gemini",
    url: `https://www.google.com/search?udm=50&q=${aiPrompt}`,
  },
  { title: "Claude", url: `https://claude.ai/new?q=${aiPrompt}` },
  { title: "ChatGPT", url: `https://chatgpt.com/?q=${aiPrompt}` },
  { title: "Perplexity", url: `https://www.perplexity.ai/search?q=${aiPrompt}` },
  { title: "Grok", url: `https://grok.com/?q=${aiPrompt}` },
];

// Verified public product deployments.
const products = [
  { title: "Starboard", url: "https://starboard.razeev.com" },
  { title: "Hangry UI", url: "https://ui.razeev.com" },
  { title: "Qwizzed", url: "https://qwizzed.rajeevpuri.com.np" },
];

function ProductLinks() {
  return (
    <nav aria-label="Products" className="grid">
      {products.map((product) => (
        <a
          key={product.title}
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center py-2.5 text-sm font-medium leading-6 text-zinc-400 transition-colors hover:border-primary/50 hover:text-white focus-visible:outline-2 focus-visible:outline-primary"
        >
          {product.title}
        </a>
      ))}
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-border selection:bg-blue-600 selection:text-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
      />
      <Container>
        <div className="space-y-8 border-b border-border px-5 py-10 md:space-y-10 md:px-10 md:py-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-zinc-100 md:text-5xl">
              Ready to ship your product
            </h2>
            <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8">
              <a
                href="/projects"
                className="inline-flex min-h-11 items-center py-2.5 text-base font-medium leading-6 text-zinc-400 underline-offset-4 transition-colors hover:text-zinc-100 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                See my work
              </a>
              <CalBookingButton />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-b border-border px-5 py-10 md:grid-cols-4 lg:grid-cols-[1.4fr_repeat(4,1fr)] md:gap-8 md:px-10 md:py-14">
          <div className="col-span-2 space-y-4 md:col-span-4 lg:col-span-1">
            <Image
              src="https://assests.rajeevpuri.com.np/site/lettermark.svg"
              width={162}
              height={46}
              alt="Rajeev Puri"
              className="h-8 w-auto"
            />
            <Suspense>
              <p className="text-sm leading-6 text-zinc-500">
                &copy; {currentYear} Rajeev Puri.
              </p>
            </Suspense>
          </div>

          <div>
            <h3 className="mb-4 text-base font-semibold leading-6 text-zinc-100">
              Pages
            </h3>
            <nav aria-label="Footer navigation" className="grid">
              {quicklink.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  className="group flex min-h-11 items-center justify-between gap-3 py-2.5 text-sm font-medium leading-6 text-zinc-400 transition-colors hover:border-primary/50 hover:text-white focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span>{link.title}</span>
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h3 className="mb-4 text-base font-semibold leading-6 text-zinc-100">
              Ask AI
            </h3>
            <nav aria-label="Ask AI about this portfolio" className="grid">
              {aiLinks.map(({ title, url }) => (
                <a
                  key={title}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-3 text-sm font-medium leading-6 text-zinc-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {title}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h3 className="mb-4 text-base font-semibold leading-6 text-zinc-100">
              Product
            </h3>
            <ProductLinks />
          </div>
          <div>
            <h3 className="mb-4 text-base font-semibold leading-6 text-zinc-100">
              Social
            </h3>
            <Socialicons
              size="sm"
              showLabel
              showIcon={false}
              gap="gap-0"
              className="flex-col items-start [&_a]:min-h-11 [&_a]:gap-3 [&_a]:text-zinc-400 [&_a:hover]:text-white [&_span]:font-medium [&_span]:leading-6 [&_svg]:size-6 [&_svg]:shrink-0"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between py-6">
          <Socialicons
            size="sm"
            gap="gap-3"
            className="items-center [&_a]:grid [&_a]:size-10 [&_a]:place-items-center [&_svg]:size-6"
          />
          <nav
            aria-label="Footer quick links"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:gap-x-8"
          >
            {...quicklink.map((link) => (
              <a
                key={link.id}
                href={link.url}
                className="py-2 text-sm leading-6 text-zinc-500 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-primary"
              >
                {link.title}
              </a>
            ))}
          </nav>
        </div>
        <FooterArt />
      </Container>
    </footer>
  );
}
