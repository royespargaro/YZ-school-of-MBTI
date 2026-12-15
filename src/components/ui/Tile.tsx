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
    ? 'border-amber-gold bg-gradient-to-b from-amber-gold/15 via-vellum-elevated/80 to-vellum/70 backdrop-blur-sm'
    : 'border-ivory/14 bg-gradient-to-b from-vellum-elevated/72 to-vellum/55 backdrop-blur-sm';

  const hover = interactive
    ? 'transition-colors duration-150 motion-reduce:transition-none hover:border-ivory/35'
    : '';

  return (
    <div className={`rounded-xl border p-6 ${tone} ${hover} ${className}`} {...rest}>
      {children}
    </div>
  );
}
