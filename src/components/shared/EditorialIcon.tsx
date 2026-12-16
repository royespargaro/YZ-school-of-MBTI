import type { SVGProps } from 'react';

export type EditorialIconName = 'mirror' | 'axis' | 'external';

interface EditorialIconProps extends Omit<SVGProps<SVGSVGElement>, 'name' | 'width' | 'height'> {
  name: EditorialIconName;
  size?: 14 | 16;
}

export function EditorialIcon({ name, size, className, ...props }: EditorialIconProps) {
  const dimension = size ?? (name === 'external' ? 16 : 14);

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={dimension}
      height={dimension}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={['editorial-icon inline-flex shrink-0 align-middle', className].filter(Boolean).join(' ')}
      {...props}
    >
      {name === 'mirror' && (
        <>
          <path d="M4.25 3.25H2.75v9.5h1.5" />
          <path d="M11.75 3.25h1.5v9.5h-1.5" />
          <path d="M6.25 5.25 8 8l-1.75 2.75" />
          <path d="M9.75 5.25 8 8l1.75 2.75" />
        </>
      )}
      {name === 'axis' && (
        <>
          <path d="M3 8h10" />
          <circle cx="2.5" cy="8" r="1" fill="currentColor" stroke="none" />
          <circle cx="13.5" cy="8" r="1" fill="currentColor" stroke="none" />
          <path d="M8 5.5v5" />
        </>
      )}
      {name === 'external' && (
        <>
          <path d="M5 11 11.25 4.75" />
          <path d="M6.25 4.75h5v5" />
        </>
      )}
    </svg>
  );
}

export function MirrorText({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split('↔').map((part, index, parts) => (
        <span key={index} className={className}>
          {part}
          {index < parts.length - 1 && (
            <span className="align-middle inline-flex mx-1">
              <EditorialIcon name="mirror" size={14} />
            </span>
          )}
        </span>
      ))}
    </>
  );
}
