import { ArrowUp } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bakery-footer">
      <span>Whisk & Blisk · Bangalore</span>
      <a href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
    </footer>
  );
}
