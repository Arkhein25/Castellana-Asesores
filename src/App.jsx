import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutStats from "./components/AboutStats";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import PrivacyNotice from "./components/PrivacyNotice.jsx";
import TerminosCondiciones from "./pages/TerminosCondiciones";
import PoliticaPrivacidad from "./pages/PoliticaPrivacidad";
import PoliticaCookies from "./pages/PoliticaCookies";
import FAQ from "./pages/FAQ";

function getCurrentHash() {
  return window.location.hash || "#inicio";
}

export default function App() {
  const [hash, setHash] = useState(getCurrentHash);

  useEffect(() => {
    const onHashChange = () => {
      setHash(getCurrentHash());
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigateToHomeSection = (sectionHash) => {
    if (window.location.hash !== sectionHash) {
      window.location.hash = sectionHash;
    } else {
      const target = document.querySelector(sectionHash);
      target?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLinkClick = (e) => {
    const anchor = e.target.closest("a[href^='#']");
    if (!anchor) return;

    const href = anchor.getAttribute("href");
    const legalOrFaqRoutes = ["#terminos", "#privacidad", "#cookies", "#faq"];

    if (legalOrFaqRoutes.includes(href)) {
      if (window.location.hash === href) {
        setHash(href);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (
      legalOrFaqRoutes.includes(hash) &&
      ["#inicio", "#conocenos", "#servicios", "#contacto"].includes(href)
    ) {
      e.preventDefault();
      window.location.hash = href;
      setHash(href);
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    }
  };

  const renderContent = () => {
    switch (hash) {
      case "#terminos":
        return <TerminosCondiciones />;
      case "#privacidad":
        return <PoliticaPrivacidad />;
      case "#cookies":
        return <PoliticaCookies />;
      case "#faq":
        return <FAQ />;
      default:
        return (
          <main className="flex-grow">
            <Hero />
            <AboutStats />
            <Services />
            <Contact />
          </main>
        );
    }
  };

  return (
    <div
      onClick={handleLinkClick}
      className="min-h-screen flex flex-col bg-[#0d0d0d]"
    >
      <Navbar onSelectSection={navigateToHomeSection} />
      <div className="flex-grow flex flex-col">{renderContent()}</div>
      <Footer />
      <PrivacyNotice />
    </div>
  );
}
