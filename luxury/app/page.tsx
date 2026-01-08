import CustomCursor from "./components/CustomCursor";
import PageTransition from "./components/PageTransition";
import HeroSection from "./components/HeroSection";
import HorizontalWork from "./components/HorizontalWork";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <>
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Page Load Transition */}
      <PageTransition />

      {/* Noise Texture Overlay */}
      <div className="noise-overlay" />

      {/* Main Content */}
      <main>
        {/* Hero - Editorial Opening */}
        <HeroSection />

        {/* Work - Horizontal Scroll Gallery */}
        <HorizontalWork />

        {/* About - Split Layouts & Pull Quotes */}
        <AboutSection />

        {/* Contact - Cinema Fade */}
        <ContactSection />
      </main>
    </>
  );
}
