import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Anatomy from "@/components/Anatomy";
import Work from "@/components/Work";
import { Process, Pricing, Faq } from "@/components/Sections";
import Cta from "@/components/Cta";
import Logo from "@/components/Logo";
import Intro from "@/components/Intro";

export default function Home() {
  return (
    <>
      <Intro />
      <Nav />
      <main>
        <Hero />
        <Anatomy />
        <Work />
        <Process />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-brand">
              <a href="#top" className="wordmark" aria-label="LetShoot, back to top"><Logo /></a>
              <p>One-minute reels for brands. Written, filmed and edited in a week.</p>
              <a href="#contact" className="btn btn-primary">Book a 15-minute call</a>
            </div>

            <nav className="footer-col" aria-label="Studio">
              <h3>Studio</h3>
              <a href="#structure">How it works</a>
              <a href="#work">Work</a>
              <a href="#process">Process</a>
              <a href="#pricing">Pricing</a>
              <a href="#faq">FAQ</a>
            </nav>

            <nav className="footer-col" aria-label="Social">
              <h3>Follow</h3>
              <a href="https://www.instagram.com/letshoot4/" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="#">TikTok</a>
              <a href="#">YouTube</a>
              <a href="#">LinkedIn</a>
            </nav>

            <div className="footer-col">
              <h3>Contact</h3>
              <a href="mailto:hello@example.com">hello@example.com</a>
              <a href="tel:+10000000000">+1 000 000 0000</a>
              <p>Mon–Fri, 9am–6pm</p>
            </div>
          </div>

          <div className="footer-bottom">
            <small>© {new Date().getFullYear()} LetShoot. Photos from Unsplash.</small>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
