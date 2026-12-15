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
      className={`pb-3 border-b border-ivory/12 flex flex-col sm:flex-row sm:items-end justify-between gap-2 ${className}`}
    >
      <div className="space-y-1">
        {eyebrow && (
          <p className="text-[13px] font-medium text-stone">{eyebrow}</p>
        )}
        <h2 className="font-serif text-2xl sm:text-[28px] font-medium text-ivory leading-tight">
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
