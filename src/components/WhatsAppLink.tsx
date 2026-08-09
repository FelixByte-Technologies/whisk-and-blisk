import type { ComponentPropsWithoutRef } from "react";
import { whatsappHref } from "../config/site";

type WhatsAppLinkProps = Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "target" | "rel"
>;

export function WhatsAppLink({ children, ...props }: WhatsAppLinkProps) {
  return (
    <a href={whatsappHref} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  );
}
