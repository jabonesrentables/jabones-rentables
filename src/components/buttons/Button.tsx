import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-premium)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-lavender-500 to-lavender-600 text-white shadow-softer hover:shadow-soft hover:-translate-y-0.5 hover:from-lavender-600 hover:to-lavender-700",
  secondary:
    "bg-white text-lavender-700 border border-lavender-200 shadow-xs hover:border-lavender-300 hover:bg-lavender-50 hover:-translate-y-0.5 hover:shadow-softer",
  ghost: "text-lavender-700 hover:bg-lavender-50",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

interface StyleProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = StyleProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    external?: boolean;
  };

type NativeButtonProps = StyleProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

function getClasses(
  variant: Variant = "primary",
  size: Size = "md",
  className = ""
) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

function AnimatedIcon({ icon }: { icon: ReactNode }) {
  if (!icon) return null;
  return (
    <span className="inline-flex transition-transform duration-300 ease-[var(--ease-premium)] group-hover/btn:translate-x-0.5">
      {icon}
    </span>
  );
}

export function Button(props: ButtonProps) {
  const { variant, size, icon, className, children } = props;
  const classes = getClasses(variant, size, className);

  if (props.href) {
    const { href, external, ...anchorRest } = props as LinkButtonProps;

    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...omitStyleProps(anchorRest)}
        >
          {children}
          <AnimatedIcon icon={icon} />
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...omitStyleProps(anchorRest)}>
        {children}
        {icon}
      </Link>
    );
  }

  const { href: _href, ...buttonRest } = props as NativeButtonProps;
  void _href;

  return (
    <button className={classes} {...omitStyleProps(buttonRest)}>
      {children}
      {icon}
    </button>
  );
}

function omitStyleProps<T extends StyleProps>(props: T) {
  const { variant, size, icon, className, children, ...rest } = props;
  void [variant, size, icon, className, children];
  return rest;
}
