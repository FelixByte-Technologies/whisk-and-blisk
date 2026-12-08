import { useReducedMotion } from "framer-motion";

export const gentleEase = [0.22, 0.75, 0.28, 1] as const;

export function useScrollReveal() {
  const reduceMotion = useReducedMotion();

  return {
    initial: reduceMotion ? false as const : { opacity: 0, y: 20, scale: 0.98 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, amount: 0.16 },
    transition: { duration: reduceMotion ? 0 : 0.55, ease: gentleEase },
  };
}
