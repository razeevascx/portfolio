interface BlogBodyProps {
  children: React.ReactNode;
  className?: string;
}

export function BlogBody({ children, className = '' }: BlogBodyProps) {
  return (
    <p
      className={`
        my-5
        ${className}
      `}
    >
      {children}
    </p>
  );
}
