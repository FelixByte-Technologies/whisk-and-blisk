import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={
        centered
          ? "mx-auto max-w-2xl text-center"
          : "flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
      }
    >
      <div className={centered ? undefined : "max-w-2xl"}>
        <p className="text-xs font-bold uppercase tracking-[.22em] text-cocoa-500">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-cocoa-900 sm:text-5xl">
          {title}
        </h2>
        {description && (
          <p
            className={`mt-4 leading-7 text-cocoa-700/75 ${centered ? "" : "max-w-xl"}`}
          >
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
