import Image from "next/image";

import arrowIcon from "@/assets/arrow.png";
import { navItems } from "@/data/portfolio";

/** Small icon image with 2rem of space on each side (the old `.icon` class). */
export const iconClass = "box-content h-8 w-8 px-8";

/** Underline-on-hover style used by nav, footer and contact links. */
export const textLinkClass =
  "text-black no-underline transition-all duration-300 hover:text-[grey] hover:underline hover:decoration-underline hover:underline-offset-[1rem]";

/** Shared section spacing: full-height sections side by side on desktop, compact on smaller screens. */
export const sectionClass =
  "relative box-border m-[0.5%] pt-[4vh] xl:mx-40 xl:my-0 xl:min-h-[96vh]";

/** Square picture box: 400px on desktop, 275px on tablet, 46vh tall on phones. */
export const picContainerClass =
  "mx-auto mb-8 flex h-[46vh] w-auto justify-center sm:h-[275px] sm:w-[275px] xl:mx-0 xl:my-auto xl:h-[400px] xl:w-[400px]";

/** Rounded bordered card (used for about, skills and projects). */
export const cardClass =
  "flex-1 rounded-[2rem] border-[0.1rem] border-line p-4 text-center";

/** Row of cards: wraps on phones, side by side from 600px up. */
export const cardRowClass =
  "mb-8 mt-0 flex flex-wrap gap-8 sm:flex-nowrap xl:mt-8";

/** Card heading (add a colour and margin where used). */
export const subtitleClass =
  "flex justify-center text-xl font-semibold sm:text-[1.75rem]";

const buttonVariants = {
  solid: "border-ink bg-ink text-white hover:bg-black",
  outline:
    "border-ink bg-transparent text-black hover:border-white hover:bg-ink hover:text-white",
  project:
    "border-line bg-transparent text-black hover:border-white hover:bg-ink hover:text-white",
} as const;

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof buttonVariants;
  newTab?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "outline",
  newTab = false,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-block w-32 rounded-[2rem] border-[0.1rem] p-4 text-center text-[0.8125rem] font-semibold transition-all duration-300 ${buttonVariants[variant]}`}
    >
      {children}
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <>
      <p className="text-center">{eyebrow}</p>
      <h1 className="text-center text-[2rem] font-bold sm:text-5xl">
        {title}
      </h1>
    </>
  );
}

/** Arrow in the bottom-right corner that scrolls to the next section (desktop only). */
export function NextSectionArrow({ href }: { href: `#${string}` }) {
  return (
    <a
      href={href}
      aria-label="Go to next section"
      className="absolute -right-40 bottom-[0.1rem] hidden xl:block"
    >
      <Image src={arrowIcon} alt="" className={iconClass} />
    </a>
  );
}

export function NavLinks({
  className = "",
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <ul
      className={`flex list-none flex-col gap-2 text-center sm:flex-row sm:gap-8 sm:text-2xl ${className}`}
    >
      {navItems.map((item) => (
        <li key={item.href}>
          <a href={item.href} onClick={onNavigate} className={textLinkClass}>
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
