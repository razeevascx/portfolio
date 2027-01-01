import * as motion from "motion/react-client";
import { type Skill } from "@/lib/skills-data";
import { cn } from "@/lib/utils";

interface SkillCardProps {
  skill: Skill;
  className?: string;
}

const SkillCard = ({ skill, className }: SkillCardProps) => {
  return (
    <motion.div
      className={cn(
        "group flex flex-col items-center gap-2 rounded-md border bg-background p-3 text-center transition-colors hover:bg-muted sm:flex-row sm:gap-3 sm:p-4 sm:text-left",
        className,
      )}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="transition-transform duration-500 group-hover:scale-110 shrink-0">
        {skill.icon}
      </div>
      <p className="text-sm font-medium tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-base">
        {skill.label}
      </p>
    </motion.div>
  );
};

export default SkillCard;
