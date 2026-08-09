import { ArrowRight, MessageCircle, Sparkles, Star } from "lucide-react";
import { WhatsAppLink } from "../components/WhatsAppLink";

const highlights = [
  { value: "4-5", label: "days shelf life" },
  { value: "1 day", label: "advance order" },
  { value: "100%", label: "made with care" },
] as const;

export function HeroSection() {
  return (
    <section className="texture relative">
      <div className="mx-auto grid min-h-190 max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[.92fr_1.08fr] lg:px-10 lg:py-20">
        <div className="reveal max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blush-200 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[.18em] text-cocoa-600">
            <Sparkles size={14} /> Small-batch • made to order
          </div>
          <h1 className="font-display text-5xl font-semibold leading-[.98] tracking-[-.04em] text-cocoa-900 sm:text-6xl lg:text-7xl">
            Bangalore’s favourite cookie tins,
            <span className="block italic text-cocoa-500">
              fresh from the oven.
            </span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-cocoa-700/80 sm:text-lg">
            Handcrafted in our home bakery near Banashankari and Gubbalala —
            from signature cookie tins and brookies to celebration cakes and
            comfort bakes, delivered across Bangalore.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-cocoa-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-cocoa-900"
            >
              Explore our bakes <ArrowRight size={17} />
            </a>
            <WhatsAppLink className="inline-flex items-center gap-2 rounded-full border border-cocoa-700/20 bg-white/70 px-6 py-3.5 text-sm font-semibold text-cocoa-700 transition hover:bg-white">
              <MessageCircle size={17} /> Ask what’s fresh
            </WhatsAppLink>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-5 border-t border-cocoa-900/10 pt-7 text-sm text-cocoa-700">
            {highlights.map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="block font-display text-2xl font-semibold text-cocoa-900">
                    {item.value}
                  </span>
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-2xl lg:mx-0">
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-[2.2rem] bg-blush-100 soft-shadow sm:rounded-[3rem]">
            <img
              src="/images/cookie-tins.png"
              alt="Whisk & Blisk cookie gift tins"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-cocoa-900/70 to-transparent p-7 pt-24 text-white sm:p-9">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.2em] text-white/70">
                    Signature bake
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                      Signature Cookie Tin Boxes
                  </p>
                </div>
                <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
                  From ₹280
                </span>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 hidden w-44 rotate-[-4deg] rounded-2xl bg-white p-4 soft-shadow sm:block">
            <div
              className="flex gap-1 text-gold-400"
              aria-label="Five star rating"
            >
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={index}
                  size={15}
                  fill="currentColor"
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="mt-2 text-sm font-semibold text-cocoa-900">
              Fresh, gooey & gift-ready.
            </p>
            <p className="mt-1 text-xs leading-5 text-cocoa-700/70">
              Warm for 1 minute before serving.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
