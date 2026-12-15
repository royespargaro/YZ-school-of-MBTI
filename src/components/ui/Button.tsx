import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'quiet';
type ButtonSize = 'md' | 'sm';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-amber-gold via-amber-gold to-amber-gold/85 text-ink font-semibold shadow-[0_8px_24px_-6px_color-mix(in_srgb,var(--color-amber-gold)_45%,transparent)] hover:brightness-105 active:translate-y-px border border-transparent',
  secondary:
    'border border-ivory/18 bg-gradient-to-b from-vellum-elevated/80 to-vellum/65 backdrop-blur-sm text-ivory font-medium hover:border-ivory/38 hover:from-vellum-elevated hover:to-vellum/80 active:translate-y-px',
  quiet:
    'text-stone font-medium hover:text-ivory underline underline-offset-4 border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  sm: 'min-h-[44px] px-3.5 py-2 text-[13px]',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-md transition-colors duration-150 motion-reduce:transition-none cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export function Button({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const classes = `${BASE_CLASSES} ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`;

  if (rest.as === 'a') {
    const { as: _as, ...anchorProps } = rest;
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { as: _as, type = 'button', ...buttonProps } = rest;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
