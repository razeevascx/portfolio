import type { services } from "@/lib/constants";
import * as motion from "motion/react-client";

type ServiceCardProps = {
  service: (typeof services)[number];
};

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative min-w-0 overflow-hidden rounded-md border border-border bg-background transition-colors duration-300 hover:border-primary"
    >
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-muted/50 dark:bg-zinc-900/10 p-3 md:h-52 md:p-4">
        <div className="z-10 h-full w-full max-w-sm transition-transform duration-500 group-hover:scale-110">
          {service.illustration}
        </div>
        {/* Decorative Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity"
          style={{
            backgroundImage: "radial-gradient(#2883ff 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Scanning Overlay Effect */}
        <div className="absolute top-0 left-0 w-full h-px bg-accent-purple/30 -translate-y-full group-hover:animate-[scan_3s_linear_infinite]" />
      </div>

      <div className="p-5 md:p-6 bg-background border-t border-border group-hover:border-accent-purple/50 transition-colors">
        <h3 className="text-xl md:text-2xl font-bold leading-tight text-foreground group-hover:text-primary transition-colors duration-300">
          {service.title}
        </h3>

      </div>
    </motion.div>
  );
}
