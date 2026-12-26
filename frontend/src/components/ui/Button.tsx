import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkButtonProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#FF9138] to-[#FFAE63] text-[#18171B] font-semibold border border-[#FF9138] hover:brightness-110 shadow-[0_0_32px_rgba(255,145,56,0.28)]',
  secondary:
    'bg-[#18171B]/70 text-[#F4F1EB] font-medium border border-[#F4F1EB]/25 hover:border-[#FF9138] hover:text-[#FF9138]',
  ghost:
    'bg-transparent text-[#A6A3AB] hover:text-[#F4F1EB] border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs tracking-wide',
  md: 'px-6 py-3 text-sm tracking-wide',
  lg: 'px-7 py-3.5 text-sm sm:text-base tracking-wide',
};

export function Button(props: ButtonProps | LinkButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    withArrow = false,
    children,
    className = '',
    ...rest
  } = props;

  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9138] disabled:opacity-45 disabled:pointer-events-none cursor-pointer select-none',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(' ');

  if ('href' in props && props.href) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
        <span>{children}</span>
        {withArrow && <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      <span>{children}</span>
      {withArrow && <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </button>
  );
}
