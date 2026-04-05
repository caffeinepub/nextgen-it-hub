import { Toaster } from "@/components/ui/sonner";
import { useCallback, useEffect, useState } from "react";
import CartPanel from "./components/CartPanel";
import ChatBot from "./components/ChatBot";
import DocumentHub from "./components/DocumentHub";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ITServices from "./components/ITServices";
import JobsSection from "./components/JobsSection";
import StoreSection from "./components/StoreSection";
import AdminPanel from "./pages/AdminPanel";
import ZubeenGargTribute from "./pages/ZubeenGargTribute";

function MainApp() {
  const [activeSection, setActiveSection] = useState("home");
  const [cartOpen, setCartOpen] = useState(false);

  const SECTIONS = [
    "home",
    "services",
    "store",
    "jobs",
    "documents",
    "contact",
  ];

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.3, rootMargin: "-64px 0px 0px 0px" },
    );

    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((section: string) => {
    if (section === "admin") {
      window.location.href = "/admin";
      return;
    }
    if (section === "zubeen-garg") {
      window.location.href = "/zubeen-garg";
      return;
    }
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(section);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onCartOpen={() => setCartOpen(true)}
      />

      <main>
        <Hero onNavigate={handleNavigate} />
        <ITServices />
        <StoreSection onCartOpen={() => setCartOpen(true)} />
        <JobsSection />
        <DocumentHub />
      </main>

      <Footer onNavigate={handleNavigate} />

      <ChatBot />

      <CartPanel isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

export default function App() {
  const path = window.location.pathname;

  const isAdmin = path === "/admin" || path.startsWith("/admin");
  const isZubeen = path === "/zubeen-garg" || path.startsWith("/zubeen-garg");

  return (
    <>
      <Toaster richColors position="top-right" />
      {isAdmin ? (
        <AdminPanel />
      ) : isZubeen ? (
        <ZubeenGargTribute />
      ) : (
        <MainApp />
      )}
    </>
  );
}
