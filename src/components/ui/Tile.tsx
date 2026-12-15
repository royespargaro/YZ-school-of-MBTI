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
    ? 'border-amber-gold/55 bg-amber-gold/[0.045]'
    : 'border-ivory/12 bg-[#191714]';

  const hover = interactive
    ? 'transition-colors duration-150 motion-reduce:transition-none hover:border-ivory/35'
    : '';

  return (
    <div className={`rounded-md border p-5 sm:p-6 ${tone} ${hover} ${className}`} {...rest}>
      {children}
    </div>
  );
}
