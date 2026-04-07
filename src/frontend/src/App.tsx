import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import NextGenBanner from "./components/NextGenBanner";
import StoreSection from "./components/StoreSection";
import { CartProvider } from "./contexts/CartContext";
import AdminPanel from "./pages/AdminPanel";
import ZubeenGargTribute from "./pages/ZubeenGargTribute";

// Apply saved theme colors on load
function applyThemeColors() {
  try {
    const saved = localStorage.getItem("siteThemeColors");
    if (saved) {
      const colors = JSON.parse(saved) as Record<string, string>;
      const root = document.documentElement;
      if (colors.primary)
        root.style.setProperty("--site-primary", colors.primary);
      if (colors.accent) root.style.setProperty("--site-accent", colors.accent);
      if (colors.headerBg)
        root.style.setProperty("--site-header-bg", colors.headerBg);
      if (colors.footerBg)
        root.style.setProperty("--site-footer-bg", colors.footerBg);
      if (colors.bgColor) root.style.setProperty("--site-bg", colors.bgColor);
    }
  } catch (_e) {
    // ignore
  }
}

applyThemeColors();

function MainApp() {
  const [cartOpen, setCartOpen] = useState(false);

  const handleNavigate = useCallback((section: string) => {
    if (section === "admin") {
      window.location.href = "/admin";
      return;
    }
    if (section === "zubeen-garg") {
      window.open("/zubeen-garg", "_blank");
      return;
    }
    // All other sections open in new tab
    const routes: Record<string, string> = {
      services: "/services",
      store: "/store",
      jobs: "/jobs",
      documents: "/documents",
      contact: "/contact",
    };
    if (routes[section]) {
      window.open(routes[section], "_blank");
      return;
    }
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--site-bg, #F5F7FA)" }}
    >
      <Header
        activeSection="home"
        onNavigate={handleNavigate}
        onCartOpen={() => setCartOpen(true)}
      />
      <NextGenBanner />

      <main>
        <Hero onNavigate={handleNavigate} activeSection="home" />
        {/* Navigation Cards Grid */}
        <HomeNavCards />
        {/* Authorised Partners Section */}
        <WeAreAuthorisedSection />
      </main>

      <Footer onNavigate={handleNavigate} />

      <ChatBot />
      <CartPanel isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

const HOME_NAV_CARDS = [
  {
    id: "store",
    emoji: "🛒",
    title: "E-Commerce Store",
    desc: "50,000+ products — laptops, mobiles, electronics & more at best prices",
    gradient: "linear-gradient(135deg, #2874F0 0%, #1a56b0 100%)",
    route: "/store",
  },
  {
    id: "jobs",
    emoji: "💼",
    title: "Jobs Portal",
    desc: "Latest government & private sector jobs from across India",
    gradient: "linear-gradient(135deg, #388E3C 0%, #2e7d32 100%)",
    route: "/jobs",
  },
  {
    id: "documents",
    emoji: "📋",
    title: "Government Documents",
    desc: "Aadhaar, PAN, Passport, Voter ID guidance + 10,000+ e-Forms",
    gradient: "linear-gradient(135deg, #7B1FA2 0%, #6a0080 100%)",
    route: "/documents",
  },
  {
    id: "services",
    emoji: "⚙️",
    title: "IT Services",
    desc: "Computer repair, networking, CCTV, web design & cybersecurity",
    gradient: "linear-gradient(135deg, #F57C00 0%, #e65100 100%)",
    route: "/services",
  },
  {
    id: "zubeen-garg",
    emoji: "🎵",
    title: "Zubeen Garg Tribute",
    desc: "40,000+ songs — explore the legend's music collection",
    gradient: "linear-gradient(135deg, #D97706 0%, #b45309 100%)",
    route: "/zubeen-garg",
  },
  {
    id: "contact",
    emoji: "📞",
    title: "Contact Us",
    desc: "Reach us in Itanagar — Mon–Sat 9AM–7PM, Sun 10AM–4PM",
    gradient: "linear-gradient(135deg, #0891b2 0%, #0e7490 100%)",
    route: "/contact",
  },
];

function HomeNavCards() {
  return (
    <section className="py-16 px-4 sm:px-6" style={{ background: "#F5F7FA" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3"
            style={{ background: "#EBF3FE", color: "#2874F0" }}
          >
            Everything in One Place
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold"
            style={{ color: "#212121" }}
          >
            Explore NextGen IT Hub
          </h2>
          <p className="mt-3 text-base" style={{ color: "#666" }}>
            Click any section to open it — each section opens in a new tab for
            easy multitasking.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HOME_NAV_CARDS.map((card, i) => (
            <button
              key={card.id}
              type="button"
              data-ocid={`home.${card.id}.card`}
              onClick={() => window.open(card.route, "_blank")}
              className="group relative overflow-hidden rounded-2xl text-left transition-all duration-300 hover:-translate-y-1"
              style={{
                background: card.gradient,
                boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
              }}
            >
              <div className="p-6">
                <div className="text-4xl mb-4" aria-hidden>
                  {card.emoji}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">
                  {card.title}
                </h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  {card.desc}
                </p>
                <div className="mt-5 flex items-center gap-1.5">
                  <span className="text-white font-semibold text-sm">Open</span>
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 group-hover:translate-x-1"
                    style={{ background: "rgba(255,255,255,0.25)" }}
                  >
                    <span className="text-white text-xs">→</span>
                  </span>
                </div>
              </div>
              {/* Decorative circle */}
              <div
                className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full opacity-20"
                style={{ background: "rgba(255,255,255,0.3)" }}
                aria-hidden
              />
              <div
                key={`${card.id}-${String(i)}`}
                className="absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-15"
                style={{ background: "rgba(255,255,255,0.4)" }}
                aria-hidden
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- We Are Authorised Section ----
interface AuthorisedCert {
  orgId: string;
  photos: string[];
  link: string;
}

const AUTHORISED_ORGS = [
  {
    id: "sbi",
    name: "State Bank of India",
    emoji: "🏦",
    color: "#2874F0",
    desc: "Authorised SBI Banking Service Point",
  },
  {
    id: "airtel",
    name: "Airtel Payment Bank",
    emoji: "📡",
    color: "#E40000",
    desc: "Authorised Airtel Payment Bank Agent",
  },
  {
    id: "protean",
    name: "Protean PAN",
    emoji: "🪧",
    color: "#1A6B3C",
    desc: "Authorised Protean (NSDL) PAN Centre",
  },
  {
    id: "csc",
    name: "Common Service Centre",
    emoji: "🖥️",
    color: "#F57C00",
    desc: "Authorised CSC VLE Service Point",
  },
  {
    id: "aadhaar",
    name: "Aadhaar",
    emoji: "🆔",
    color: "#006B45",
    desc: "Authorised Aadhaar Enrolment & Update",
  },
];

function loadCerts(): AuthorisedCert[] {
  try {
    const saved = localStorage.getItem("authorisedCerts");
    if (saved) return JSON.parse(saved) as AuthorisedCert[];
  } catch (_e) {
    // ignore
  }
  return AUTHORISED_ORGS.map((o) => ({ orgId: o.id, photos: [], link: "" }));
}

function WeAreAuthorisedSection() {
  const [certs, _setCerts] = useState<AuthorisedCert[]>(loadCerts);
  const [selectedOrg, setSelectedOrg] = useState<string | null>(null);

  const selectedCert = certs.find((c) => c.orgId === selectedOrg);
  const selectedOrgData = AUTHORISED_ORGS.find((o) => o.id === selectedOrg);

  return (
    <section className="py-16 px-4 sm:px-6" style={{ background: "#FFFDF4" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold uppercase tracking-widest mb-4"
            style={{
              background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
              color: "#fff",
              boxShadow: "0 4px 20px rgba(255,165,0,0.35)",
            }}
          >
            ❆ We Are Authorised ❆
          </div>
          <h2
            className="font-bold text-3xl sm:text-4xl mb-3"
            style={{ color: "#1a1a1a" }}
          >
            Official Authorised Service Partner
          </h2>
          <p
            className="text-base"
            style={{ color: "#666", maxWidth: "500px", margin: "0 auto" }}
          >
            Officially authorised by leading national institutions to serve you
            better
          </p>
        </div>

        {/* Logo cards grid */}
        <div className="flex flex-wrap justify-center gap-5">
          {AUTHORISED_ORGS.map((org) => (
            <button
              key={org.id}
              type="button"
              data-ocid={`authorised.${org.id}.card`}
              onClick={() => setSelectedOrg(org.id)}
              className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-white transition-all duration-200 cursor-pointer group"
              style={{
                border: "2px solid #E0E0E0",
                width: "160px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.border = "2px solid #FFD700";
                el.style.boxShadow = "0 4px 24px rgba(255,215,0,0.3)";
                el.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.border = "2px solid #E0E0E0";
                el.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)";
                el.style.transform = "translateY(0)";
              }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl"
                style={{ background: `${org.color}15` }}
              >
                {org.emoji}
              </div>
              <div className="text-center">
                <p
                  className="font-bold text-xs leading-snug"
                  style={{ color: "#212121" }}
                >
                  {org.name}
                </p>
                <p className="text-[10px] mt-1" style={{ color: "#888" }}>
                  Click to view
                </p>
              </div>
              <div
                className="w-full px-3 py-1 rounded-full text-center text-[10px] font-semibold"
                style={{ background: `${org.color}15`, color: org.color }}
              >
                AUTHORISED
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      <Dialog
        open={!!selectedOrg}
        onOpenChange={(open) => {
          if (!open) setSelectedOrg(null);
        }}
      >
        <DialogContent className="max-w-lg" data-ocid="authorised.cert.dialog">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <span className="text-2xl">{selectedOrgData?.emoji}</span>
              <div>
                <div
                  className="font-bold text-base"
                  style={{ color: "#212121" }}
                >
                  {selectedOrgData?.name}
                </div>
                <div className="text-xs font-normal" style={{ color: "#888" }}>
                  {selectedOrgData?.desc}
                </div>
              </div>
            </DialogTitle>
          </DialogHeader>

          <div className="mt-4">
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-3"
              style={{ color: "#888" }}
            >
              Certificate Photos
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[0, 1, 2, 3].map((idx) => {
                const photo = selectedCert?.photos[idx];
                return (
                  <div
                    key={idx}
                    className="aspect-video rounded-xl flex items-center justify-center overflow-hidden"
                    style={{
                      border: "1.5px solid #E0E0E0",
                      background: photo ? "transparent" : "#FAFAFA",
                    }}
                  >
                    {photo ? (
                      <img
                        src={photo}
                        alt={`Certificate ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center p-3">
                        <div className="text-2xl mb-1">🪧</div>
                        <p className="text-xs" style={{ color: "#BBB" }}>
                          Certificate {idx + 1}
                        </p>
                        <p className="text-[10px]" style={{ color: "#CCC" }}>
                          Managed by admin
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {selectedCert?.link && (
              <a
                href={selectedCert.link}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="authorised.cert.link"
                className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: "linear-gradient(135deg, #FFD700, #FFA500)",
                  color: "#fff",
                  boxShadow: "0 2px 12px rgba(255,165,0,0.3)",
                }}
              >
                🔗 View Certificate Online
              </a>
            )}
            <p
              className="text-[11px] text-center mt-3"
              style={{ color: "#AAA" }}
            >
              Certificate details managed by admin
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

// --- Jobs Page Sub-Navigation ---
const JOBS_NAV_TABS = [
  { label: "📋 All Jobs", value: "all" },
  { label: "🏛️ Government", value: "government" },
  { label: "🏢 Private Sector", value: "privateSector" },
  { label: "⭐ Featured", value: "featured" },
  { label: "⚡ Urgent", value: "urgent" },
];

function JobsPageNav({
  active,
  onChange,
}: {
  active: string;
  onChange: (val: string) => void;
}) {
  return (
    <nav
      data-ocid="jobs.subnav.panel"
      className="w-full overflow-x-auto scrollbar-none"
      style={{
        background: "#0B1F2E",
        borderBottom: "2px solid rgba(212,175,55,0.4)",
      }}
    >
      <div className="flex items-center gap-1 px-4 py-3 min-w-max mx-auto max-w-7xl">
        {JOBS_NAV_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            data-ocid={`jobs.subnav.${tab.value}.tab`}
            onClick={() => onChange(tab.value)}
            className="px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap"
            style={{
              background:
                active === tab.value
                  ? "linear-gradient(135deg, #D4AF37, #FFD700)"
                  : "rgba(255,255,255,0.07)",
              color:
                active === tab.value ? "#1a1a2e" : "rgba(255,255,255,0.75)",
              fontWeight: active === tab.value ? "700" : "500",
              border:
                active === tab.value
                  ? "none"
                  : "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

// --- Standalone page wrappers ---
function StorePage() {
  const [cartOpen, setCartOpen] = useState(false);
  const handleNavigate = useCallback((section: string) => {
    if (section === "admin") {
      window.location.href = "/admin";
      return;
    }
    window.open(`/${section}`, "_blank");
  }, []);
  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--site-bg, #F5F7FA)" }}
    >
      <Header
        activeSection="store"
        onNavigate={handleNavigate}
        onCartOpen={() => setCartOpen(true)}
      />
      <NextGenBanner />
      <main>
        <StoreSection onCartOpen={() => setCartOpen(true)} />
      </main>
      <Footer onNavigate={handleNavigate} />
      <CartPanel isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <ChatBot />
    </div>
  );
}

function JobsPage() {
  const [activeSector, setActiveSector] = useState("all");

  const handleNavigate = useCallback((section: string) => {
    if (section === "admin") {
      window.location.href = "/admin";
      return;
    }
    window.open(`/${section}`, "_blank");
  }, []);

  const handleSectorChange = (val: string) => {
    setActiveSector(val);
    // Scroll to jobs section smoothly
    setTimeout(() => {
      const el = document.getElementById("jobs");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--site-bg, #F5F7FA)" }}
    >
      <Header
        activeSection="jobs"
        onNavigate={handleNavigate}
        onCartOpen={() => {}}
      />
      <NextGenBanner />
      <JobsPageNav active={activeSector} onChange={handleSectorChange} />
      <main>
        <JobsSection initialSector={activeSector} />
      </main>
      <Footer onNavigate={handleNavigate} />
      <ChatBot />
    </div>
  );
}

function DocumentsPage() {
  const handleNavigate = useCallback((section: string) => {
    if (section === "admin") {
      window.location.href = "/admin";
      return;
    }
    window.open(`/${section}`, "_blank");
  }, []);
  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--site-bg, #F5F7FA)" }}
    >
      <Header
        activeSection="documents"
        onNavigate={handleNavigate}
        onCartOpen={() => {}}
      />
      <NextGenBanner />
      <main>
        <DocumentHub />
      </main>
      <Footer onNavigate={handleNavigate} />
      <ChatBot />
    </div>
  );
}

function ServicesPage() {
  const handleNavigate = useCallback((section: string) => {
    if (section === "admin") {
      window.location.href = "/admin";
      return;
    }
    window.open(`/${section}`, "_blank");
  }, []);
  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--site-bg, #F5F7FA)" }}
    >
      <Header
        activeSection="services"
        onNavigate={handleNavigate}
        onCartOpen={() => {}}
      />
      <NextGenBanner />
      <main>
        <ITServices />
      </main>
      <Footer onNavigate={handleNavigate} />
      <ChatBot />
    </div>
  );
}

function ContactPage() {
  const handleNavigate = useCallback((section: string) => {
    if (section === "admin") {
      window.location.href = "/admin";
      return;
    }
    window.open(`/${section}`, "_blank");
  }, []);
  useEffect(() => {
    // Scroll to contact/footer on mount
    setTimeout(() => {
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  }, []);
  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--site-bg, #F5F7FA)" }}
    >
      <Header
        activeSection="contact"
        onNavigate={handleNavigate}
        onCartOpen={() => {}}
      />
      <NextGenBanner />
      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center mb-12">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3"
              style={{ background: "#EBF3FE", color: "#2874F0" }}
            >
              Get In Touch
            </div>
            <h1
              className="font-display text-4xl font-bold mb-4"
              style={{ color: "#212121" }}
            >
              Contact NextGen IT Hub
            </h1>
            <p className="text-lg" style={{ color: "#666" }}>
              We are here to help with all your IT needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: "📍",
                label: "Address",
                value: "Main Market Road, Itanagar, Arunachal Pradesh – 791111",
              },
              { icon: "📞", label: "Phone", value: "+91 98640-00000" },
              { icon: "📧", label: "Email", value: "info@nextgenithuib.in" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-6 text-center shadow-sm"
                style={{ border: "1px solid #E0E0E0" }}
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <div
                  className="font-bold text-sm mb-1"
                  style={{ color: "#2874F0" }}
                >
                  {item.label}
                </div>
                <div className="text-sm" style={{ color: "#666" }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  const path = window.location.pathname;

  const isAdmin = path === "/admin" || path.startsWith("/admin");
  const isZubeen = path === "/zubeen-garg" || path.startsWith("/zubeen-garg");
  const isStore = path === "/store";
  const isJobs = path === "/jobs";
  const isDocs = path === "/documents";
  const isServices = path === "/services";
  const isContact = path === "/contact";

  return (
    <CartProvider>
      <Toaster richColors position="top-right" />
      {isAdmin ? (
        <AdminPanel />
      ) : isZubeen ? (
        <ZubeenGargTribute />
      ) : isStore ? (
        <StorePage />
      ) : isJobs ? (
        <JobsPage />
      ) : isDocs ? (
        <DocumentsPage />
      ) : isServices ? (
        <ServicesPage />
      ) : isContact ? (
        <ContactPage />
      ) : (
        <MainApp />
      )}
    </CartProvider>
  );
}
