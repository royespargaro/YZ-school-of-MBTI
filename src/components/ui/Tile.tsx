import { HTMLAttributes, ReactNode } from 'react';

interface TileProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  highlighted?: boolean;
  interactive?: boolean;
}

export function Tile({
  children,
  highlighted = false,
  interactive = false,
  className = '',
  ...rest
}: TileProps) {
  const tone = highlighted
    ? 'border-teal-text/45 bg-teal/20'
    : 'border-ivory/12 bg-vellum';

  const hover = interactive
    ? 'transition-colors duration-150 motion-reduce:transition-none hover:border-teal-text/45 hover:bg-vellum-elevated'
    : '';

  return (
    <div className={`rounded-md border p-5 sm:p-6 ${tone} ${hover} ${className}`} {...rest}>
      {children}
    </div>
  );
}
