import { Clock3, Heart, PackageCheck } from "lucide-react";

const benefits = [
  { label: "Handmade in small batches", Icon: Heart },
  { label: "Beautifully packed", Icon: PackageCheck },
  { label: "Made fresh to order", Icon: Clock3 },
] as const;

export function TrustBar() {
  return (
    <section
      className="border-y border-cocoa-900/5 bg-white/70 py-5"
      aria-label="Our promise"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-5 text-xs font-semibold uppercase tracking-[.17em] text-cocoa-600 sm:px-8 lg:px-10">
        {benefits.map(({ label, Icon }) => (
          <span key={label} className="inline-flex items-center gap-2">
            <Icon size={15} /> {label}
          </span>
        ))}
      </div>
    </section>
  );
}
