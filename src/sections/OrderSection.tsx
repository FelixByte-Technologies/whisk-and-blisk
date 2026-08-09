import { Instagram, MessageCircle } from "lucide-react";
import { WhatsAppLink } from "../components/WhatsAppLink";

const orderSteps = [
  {
    title: "Choose your bake",
    description: "Pick a menu favourite or ask about a custom order.",
  },
  {
    title: "Message on WhatsApp",
    description: "Share quantity, preferred date and any personalisation.",
  },
  {
    title: "We bake it fresh",
    description: "Please allow at least one day’s notice for preparation.",
  },
] as const;

export function OrderSection() {
  return (
    <section id="order" className="px-5 pb-24 sm:px-8 lg:px-10 lg:pb-28">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.25rem] bg-blush-100 p-7 sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_.75fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.22em] text-cocoa-500">
              Ready when you are
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight text-cocoa-900 sm:text-5xl">
              Planning a celebration or simply craving something warm?
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-cocoa-700/75">
              Orders are prepared fresh and delivered across Bangalore, so
              please place yours at least one day in advance. For the best
              cookie tin or brookie experience, warm it for about one minute
              before serving.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppLink className="inline-flex items-center gap-2 rounded-full bg-cocoa-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-cocoa-900">
                <MessageCircle size={17} /> Order on WhatsApp
              </WhatsAppLink>
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 rounded-full border border-cocoa-700/20 bg-white/60 px-6 py-3.5 text-sm font-semibold text-cocoa-700"
              >
                <Instagram size={17} /> See more bakes
              </a>
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-white/70 p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-cocoa-900">
              Before you order
            </h3>
            <ol className="mt-6 space-y-5">
              {orderSteps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream-100 text-cocoa-700">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-cocoa-900">{step.title}</p>
                    <p className="mt-1 text-sm leading-6 text-cocoa-700/70">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
