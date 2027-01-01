import SocialCards from "@/components/cards/SocialCards";
import { SocialLinkPreview, SocialPreviewGroup } from "./SocialPreview";
import { socialLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface SocialLink {
  name: string;
  url: string;
  icon: React.ReactNode;
  hoverColor?: string;
  bgColor?: string;
  description?: string;
  username?: string;
}

interface SocialiconProps {
  size?: "sm" | "md" | "lg";
  gap?: string;
  className?: string;
  links?: SocialLink[];
  showPreview?: boolean;
  showLabel?: boolean;
  showIcon?: boolean;
  showUsername?: boolean;
}

function Socialicons({
  size = "md",
  gap = "gap-4",
  links,
  className,
  showUsername = false,
  showPreview = false,
  showLabel = false,
  showIcon = true,
}: Readonly<SocialiconProps>) {
  const renderLinks = links || socialLinks;
  const sizeClasses = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-2xl",
  };

  const row = (
    <div className={cn(`flex flex-wrap ${gap} ${className}`)}>
      {renderLinks.map((link) => {
        const anchor = (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-1.5 ${sizeClasses[size]} text-muted-foreground hover:text-foreground transition-[color,scale] duration-300 motion-safe:hover:scale-110 motion-safe:active:scale-95`}
            aria-label={showUsername && link.username ? `${link.name}: ${link.username}` : link.name}
          >
            {showIcon && link.icon}
            {showLabel && link.name && (
              <span className="text-sm font-bold">{link.name}</span>
            )}
            {showUsername && link.username && (
              <span className="text-xs font-bold">{link.username}</span>
            )}
          </a>
        );

        return showPreview ? (
          <SocialLinkPreview key={link.name} trigger={anchor} label={link.name}>
            <SocialCards names={[link.name]} />
          </SocialLinkPreview>
        ) : anchor;
      })}
    </div>
  );

  return showPreview ? <SocialPreviewGroup>{row}</SocialPreviewGroup> : row;
}

export default Socialicons;
