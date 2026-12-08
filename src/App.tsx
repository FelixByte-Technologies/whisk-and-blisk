import { MotionConfig } from "framer-motion";
import { SiteFooter } from "./layout/SiteFooter";
import { SiteHeader } from "./layout/SiteHeader";
import { AboutSection } from "./sections/AboutSection";
import { GallerySection } from "./sections/GallerySection";
import { HeroSection } from "./sections/HeroSection";
import { MenuSection } from "./sections/MenuSection";
import { OrderSection } from "./sections/OrderSection";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="bakery">
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        <main id="main">
          <HeroSection />
          <MenuSection />
          <AboutSection />
          <GallerySection />
          <OrderSection />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
