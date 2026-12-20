import Link from "next/link";
import { cn } from "@/lib/utils";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section";
  id?: string;
  ariaLabelledby?: string;
};

export function Container({
  children,
  className,
  as: Component = "div",
  id,
  ariaLabelledby
}: ContainerProps) {
  return (
    <Component
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn("mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8", className)}
    >
      {children}
    </Component>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  titleId?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  titleId,
  className
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-accent-600">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={titleId}
        className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-lg leading-relaxed text-body">{description}</p>
      ) : null}
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "accent" | "secondary" | "outline" | "outlineLight";
  className?: string;
  ariaLabel?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  ariaLabel
}: ButtonProps) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const styles = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700",
    variant === "primary" &&
      "bg-brand-700 text-white shadow-sm hover:bg-brand-800 hover:shadow-md",
    variant === "accent" &&
      "bg-accent-500 text-white shadow-sm hover:bg-accent-600 hover:shadow-md",
    variant === "secondary" &&
      "bg-brand-50 text-brand-700 hover:bg-brand-100",
    variant === "outline" &&
      "border border-brand-200 bg-white text-brand-700 shadow-sm hover:border-brand-300 hover:bg-brand-50",
    variant === "outlineLight" &&
      "border border-white/40 bg-white/10 text-white hover:bg-white/20 hover:border-white/60",
    className
  );

  if (isExternal) {
    return (
      <a href={href} className={styles} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={styles} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

type PlaceholderImageProps = {
  label: string;
  className?: string;
  aspectRatio?: "video" | "square" | "portrait";
};

export function PlaceholderImage({
  label,
  className,
  aspectRatio = "video"
}: PlaceholderImageProps) {
  const ratioClass =
    aspectRatio === "square"
      ? "aspect-square"
      : aspectRatio === "portrait"
        ? "aspect-[3/4]"
        : "aspect-video";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-brand-100/60",
        ratioClass,
        className
      )}
      style={{ boxShadow: "0 18px 40px rgba(50,46,128,0.12)" }}
      role="img"
      aria-label={label}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
          <svg
            className="h-8 w-8"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
            />
          </svg>
        </div>
        <p className="text-center text-sm font-medium text-body">{label}</p>
      </div>
    </div>
  );
}
