import { ArrowUpRight } from "lucide-react";
import { WhatsAppLink } from "../components/WhatsAppLink";

export function OrderSection() {
  return (
    <section className="bakery-order" id="order" aria-labelledby="order-heading">
      <h2 id="order-heading">Shall we bake<br />you <em>something?</em></h2>
      <div className="order-note">
        <img src="/images/logo.png" alt="Whisk & Blisk, Bakes by Nikita" loading="lazy" />
        <h3>What to send us</h3>
        <p>Tell us what you’re craving, how much you need, and the date.</p>
        <p className="order-note-delivery">At least one day’s notice · Bangalore delivery</p>
        <WhatsAppLink className="bakery-button">
          Order on WhatsApp <ArrowUpRight size={20} aria-hidden="true" />
        </WhatsAppLink>
      </div>
    </section>
  );
}
