import { SiteFooter } from "./layout/SiteFooter";
import { SiteHeader } from "./layout/SiteHeader";
import { AboutSection } from "./sections/AboutSection";
import { GallerySection } from "./sections/GallerySection";
import { HeroSection } from "./sections/HeroSection";
import { MenuSection } from "./sections/MenuSection";
import { OrderSection } from "./sections/OrderSection";
import { TrustBar } from "./sections/TrustBar";

function App() {
  return (
    <div id="top" className="overflow-x-hidden bg-cream-50">
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustBar />
        <MenuSection />
        <AboutSection />
        <GallerySection />
        <OrderSection />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
