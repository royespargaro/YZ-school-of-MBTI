import { ReactNode } from 'react';

interface SectionHeaderProps {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  title,
  eyebrow,
  subtitle,
  action,
  className = '',
}: SectionHeaderProps) {
  return (
    <div
      className={`pb-4 border-b border-ivory/12 flex flex-col sm:flex-row sm:items-end justify-between gap-3 ${className}`}
    >
      <div className="space-y-1">
        {eyebrow && (
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-teal-text">{eyebrow}</p>
        )}
        <h2 className="font-serif text-[26px] sm:text-[32px] font-medium text-ivory leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[15px] text-stone leading-relaxed max-w-2xl">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
