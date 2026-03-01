import Cursor from "/components/Cursor";
import Navbar from "/components/Navbar";
import Hero from "/components/Hero";
import MarqueeBanner from "/components/Marquee";
import Programs from "/components/Programs";
import BmiCalculator from "/components/BmiCalculator";
import Trainers from "/components/Trainers";
import Pricing from "/components/Pricing";
import Countdown from "/components/Countdown";
import Testimonials from "/components/Testimonials";
import Contact from "/components/Contact";
import Footer from "/components/Footer";
import BackToTop from "/components/BackToTop";

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <MarqueeBanner />
        <Programs />
        <BmiCalculator />
        <Trainers />
        <Pricing />
        <Countdown />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
