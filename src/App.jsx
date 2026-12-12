import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Works from "./components/Works";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LanguageProvider from "./i18n/LanguageProvider";

export default function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Works />
        <About />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
