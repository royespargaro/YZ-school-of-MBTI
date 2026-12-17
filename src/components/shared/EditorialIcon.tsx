import type { SVGProps } from 'react';

export type EditorialIconName = 'mirror' | 'axis' | 'external' | 'forward';

interface EditorialIconProps extends Omit<SVGProps<SVGSVGElement>, 'name' | 'width' | 'height'> {
  name: EditorialIconName;
  size?: 14 | 16;
}

export function EditorialIcon({ name, size, className, ...props }: EditorialIconProps) {
  const dimension = size ?? (name === 'external' || name === 'forward' ? 16 : 14);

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
          <path d="M3 5.25h10" />
          <path d="M10.5 2.75 13 5.25 10.5 7.75" />
          <path d="M13 10.75H3" />
          <path d="M5.5 8.25 3 10.75 5.5 13.25" />
        </>
      )}
      {name === 'axis' && (
        <>
          <path d="M2.5 8h11" />
          <path d="M8 4v8" />
          <path d="M4.25 6.25v3.5" />
          <path d="M11.75 6.25v3.5" />
        </>
      )}
      {name === 'external' && (
        <>
          <path d="M5 11 11.25 4.75" />
          <path d="M6.25 4.75h5v5" />
        </>
      )}
      {name === 'forward' && (
        <>
          <path d="M3.25 8h9.5" />
          <path d="M9 4.25 12.75 8 9 11.75" />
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
