import SocialCards from "@/components/cards/SocialCards";
import SocialPreview from "@/components/ui/SocialPreview";
import CopyCommand from "@/components/ui/CopyCommand";
import Socialicons from "@/components/ui/Socialicons";
import { handwriting, sectionText } from "./typography";

export default function Hero() {
  return (
    <section id="home" aria-label="About Rajeev Puri">
      <div
        id="about"
        className={`${sectionText} max-w-6xl text-left [&>p]:max-w-[51rem]`}
      >
        <p>Hey,</p>
        <h1 className="max-w-[51rem]">
          I’m <span className="text-foreground">Rajeev Puri</span>, a{" "}
          <span className={` whitespace-nowrap text-primary`}>
            Product Engineer.
          </span>{" "}
        </h1>
        <p>
          I love turning ideas into real, usable products. I love experimenting
          with new technologies, solving real problems, and learning through
          building.
        </p>
        <div className="max-w-[51rem]">
          Reach out to me at{" "}
          <SocialPreview>
            <SocialCards names={["Pinterest", "Mail"]} />
          </SocialPreview>{" "}
          or find me through:
        </div>
        <Socialicons showPreview showLabel gap="gap-x-5 gap-y-3" />
        <div className="w-full max-w-xl">
          <CopyCommand
            command="curl -L https://razeev.com"
            label="View in terminal"
          />
        </div>
      </div>
    </section>
  );
}
