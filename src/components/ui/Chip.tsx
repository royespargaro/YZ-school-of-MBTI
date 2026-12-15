import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children: ReactNode;
  tone?: 'default' | 'amber';
  interactive?: boolean;
}

export function Chip({
  children,
  tone = 'default',
  interactive = false,
  className = '',
  type = 'button',
  ...rest
}: ChipProps) {
  const toneClass =
    tone === 'amber'
      ? 'border-amber-gold bg-amber-gold/15 text-amber-gold'
      : 'border-ivory/15 bg-vellum-elevated text-ivory/90';

  if (interactive) {
    return (
      <button
        type={type}
        className={`min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[13px] font-medium transition-colors duration-150 motion-reduce:transition-none cursor-pointer hover:border-ivory/40 hover:text-ivory focus-visible:outline-2 focus-visible:outline-amber-gold ${toneClass} ${className}`}
        {...rest}
      >
        {children}
      </button>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[13px] font-medium ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
