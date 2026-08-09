import { Heart, PackageCheck, Sparkles } from "lucide-react";

const values = [
  { label: "Baked with care", Icon: Heart },
  { label: "Made to delight", Icon: Sparkles },
  { label: "Gift-ready", Icon: PackageCheck },
] as const;

export function AboutSection() {
  return (
    <section id="about" className="bg-cocoa-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-28">
        <div className="grid grid-cols-2 gap-4">
          <img
            src="/images/garlic-pull-apart-top.png"
            alt="Freshly baked pull-apart bread"
            loading="lazy"
            className="mt-10 aspect-4/5 w-full rounded-4xl object-cover"
          />
          <img
            src="/images/chocolate-strawberry.png"
            alt="Chocolate dessert topped with strawberries"
            loading="lazy"
            className="aspect-4/5 w-full rounded-4xl object-cover"
          />
        </div>
        <div className="lg:pl-10">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-blush-200">
            From the kitchen
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Your neighbourhood home bakery in South Bangalore.
          </h2>
          <p className="mt-6 leading-7 text-white/70">
            Whisk & Blisk is a home bakery loved in and around Banashankari and
            Gubbalala. Every order is prepared in small batches, with care given
            to flavour, texture, finish and presentation.
          </p>
          <p className="mt-4 leading-7 text-white/70">
            From gooey brookie tins and cookies to celebration cakes and savoury
            pull-aparts, the menu is intentionally joyful — made for birthdays,
            gifts, tea-time and spontaneous cravings, with delivery available
            across Bangalore.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {values.map(({ label, Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 p-4"
              >
                <Icon className="text-blush-200" size={20} />
                <p className="mt-3 text-sm font-semibold">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
