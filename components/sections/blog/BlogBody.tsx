interface BlogBodyProps {
  children: React.ReactNode;
  className?: string;
}

export function BlogBody({ children, className = '' }: BlogBodyProps) {
  return (
    <p
      className={`
        my-4 first:mt-0 last:mb-0
        ${className}
      `}
    >
      {children}
    </p>
  );
}
