import Items from "@/components/ui/Items";
import Container from "@/components/Container";
import ProfileCard from "../ui/ProfileCard";
import SectionHeading from "../ui/SectionHeading";
import { frameworksAndTools, clouds } from "@/lib/skills-data";
import SkillCard from "@/components/cards/SkillCard";

export function TechStack() {
  return (
    <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
      {[...clouds, ...frameworksAndTools].map((skill) => (
        <SkillCard key={skill.label} skill={skill} />
      ))}
    </div>
  );
}

const About = async ({ isPage = false }: { isPage?: boolean }) => {

  return (
    <Container
      id="about"
      className="w-full p-5"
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

    </Container>
  );
};

export default About;
