import { navlink as quicklink } from "@/lib/Navlinks";
import Container from "@/components/Container";
import FooterArt from "@/components/FooterArt";
import Socialicons from "@/components/ui/Socialicons";
import CalBookingButton from "@/components/ui/CalBookingButton";

const pages = [
  { id: "home", title: "Home", url: "/" },
  ...quicklink,
];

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
  { title: "Qwizzed", url: "https://qwizzed.razeev.com" },
  { title: "Kozar", url: "https://kozar.razeev.com" },
  { title: "Grotesk Icons", url: "https://icon.razeev.com" },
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
          className="flex min-h-11 items-center py-2.5 text-sm font-medium leading-6 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
        >
          {product.title}
        </a>
      ))}
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-10 md:mt-12 overflow-hidden border-t border-border selection:bg-blue-600 selection:text-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
      />
      <Container>
        <div className="border-b border-border px-5 py-6 md:py-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
              Ready to ship your product
            </h2>
            <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8">
              <CalBookingButton />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-b border-border px-5 py-6 md:py-8">
          <div>
            <h3 className="mb-2 text-base font-semibold leading-6 text-foreground">
              Pages
            </h3>
            <nav aria-label="Footer navigation" className="grid">
              {pages.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  className="group flex min-h-11 items-center justify-between gap-3 py-2.5 text-sm font-medium leading-6 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span>{link.title}</span>
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h3 className="mb-2 text-base font-semibold leading-6 text-foreground">
              Ask AI
            </h3>
            <nav aria-label="Ask AI about this portfolio" className="grid">
              {aiLinks.map(({ title, url }) => (
                <a
                  key={title}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-3 text-sm font-medium leading-6 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {title}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h3 className="mb-2 text-base font-semibold leading-6 text-foreground">
              Product
            </h3>
            <ProductLinks />
          </div>
          <div>
            <h3 className="mb-2 text-base font-semibold leading-6 text-foreground">
              Social
            </h3>
            <Socialicons
              size="sm"
              showLabel
              showIcon={false}
              gap="gap-0"
              className="flex-col items-start [&_a]:min-h-11 [&_span]:font-medium [&_span]:leading-6"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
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
                className="py-2 text-sm leading-6 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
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
