'use client';

import { Copy, Share } from 'lucide-react';
import { IconXTwitter, IconLinkedin } from 'nucleo-social-media';
import * as motion from 'motion/react-client';
import { toast } from "@/components/hangry-ui/components/toast-store";

interface BlogShareProps {
  title: string;
  slug: string;
}

export function BlogShare({ title, slug }: BlogShareProps) {
  const url = `https://razeev.com/blog/${slug}`;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard!');
    } catch {
      toast.error('Could not copy the link. Please try again.');
    }
  };

  const handleNativeShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      // Dismissal or unavailable sharing needs no notification.
    }
  };

  const socialShares = [
    {
      name: 'X',
      icon: <IconXTwitter className="size-3.5" />,
      href: `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    },
    {
      name: 'LinkedIn',
      icon: <IconLinkedin className="size-3.5" />,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3 text-sm text-foreground-secondary">
      <span>Share on</span>
      <div className="flex items-center divide-x divide-border">
        {socialShares.map((social) => (
          <motion.a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 hover:text-foreground"
            whileTap={{ scale: 0.95 }}
            aria-label={`Share on ${social.name}`}
            title={`Share on ${social.name}`}
          >
            {social.icon}
          </motion.a>
        ))}
        <button
          type="button"
          onClick={handleShare}
          className="px-3 py-2 hover:text-foreground"
          aria-label="Copy link"
          title="Copy link"
        >
          <Copy className="size-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleNativeShare}
          className="px-3 py-2 hover:text-foreground"
          aria-label="More sharing options"
          title="More sharing options"
        >
          <Share className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
