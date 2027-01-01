import Items from "@/components/ui/Items";
import * as motion from "motion/react-client";
import ProfileCard from "../ui/ProfileCard";
import SectionHeading from "../ui/SectionHeading";
import { frameworksAndTools, clouds } from "@/lib/skills-data";
import SkillCard from "@/components/cards/SkillCard";

export function TechStack() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {[...clouds, ...frameworksAndTools].map((skill) => (
        <SkillCard key={skill.label} skill={skill} />
      ))}
    </div>
  );
}

const About = async ({ isPage = false }: { isPage?: boolean }) => {

  return (
    <motion.section
      id="about"
      className="mx-auto w-full max-w-6xl overflow-x-hidden p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Items
        Number="02"
        title="About Me"
        headingTag={isPage ? "h1" : "h2"}
      />
      <ProfileCard />
      <SectionHeading className="mt-12">
        Tech Stack.
      </SectionHeading>
      <TechStack />

    </motion.section>
  );
};

export default About;
