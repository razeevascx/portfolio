import { Children, isValidElement } from 'react';
import { getHeadingId } from '@/lib/blog-headings';

interface BlogHeadingProps {
  level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  children: React.ReactNode;
  className?: string;
}

function getChildrenText(children: React.ReactNode): string {
  let text = '';
  Children.forEach(children, (child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      text += child;
    } else if (isValidElement<{ children?: React.ReactNode }>(child)) {
      text += getChildrenText(child.props.children);
    }
  });
  return text;
}

export function BlogHeading({
  level = 'h2',
  children,
  className = '',
}: BlogHeadingProps) {
  const baseStyles = 'text-foreground scroll-m-24 mb-3 mt-7 md:mt-8 first:mt-0 font-semibold leading-snug tracking-tight';

  const sizeStyles = {
    h1: "text-3xl md:text-4xl",
    h2: "text-2xl md:text-3xl",
    h3: "text-xl md:text-2xl",
    h4: "text-lg md:text-xl",
    h5: "text-base md:text-lg",
    h6: "text-base md:text-lg",
  };

  const HeadingTag = level;
  const headingText = getChildrenText(children);
  const id = getHeadingId(headingText);

  return (
    <HeadingTag id={id} tabIndex={-1} className={`${baseStyles} ${sizeStyles[level]} ${className}`}>
      {children}
    </HeadingTag>
  );
}
