import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Services from "./components/Services";
import AILab from "./components/AILab";
import Projects from "./components/Projects";
import Pricing from "./components/Pricing";
import TeamBanner from "./components/TeamBanner";
import Process from "./components/Process";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import PortfolioAssistant from "./components/PortfolioAssistant";

export default function Home() {
  return (
    <main id="top">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Education />
      <Services />
      <AILab />
      <Projects />
      <Pricing />
      <TeamBanner />
      <Process />
      <FAQ />
      <Contact />
      <Footer />
      <PortfolioAssistant />
    </main>
  );
}
