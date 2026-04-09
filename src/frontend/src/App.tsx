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
import UserAuthModal from "./components/UserAuthModal";
import { CartProvider } from "./contexts/CartContext";
import { UserAuthProvider, useUserAuth } from "./contexts/UserAuthContext";
import { WalletProvider, useWallet } from "./contexts/WalletContext";
import AdminPanel from "./pages/AdminPanel";
import FassaiRegistrationPage from "./pages/FassaiRegistrationPage";
import UdyamRegistrationPage from "./pages/UdyamRegistrationPage";
import UserWalletPage from "./pages/UserWalletPage";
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

// ---- User Login/Register floating button ----
function UserAuthButton() {
  const { currentUser, isLoggedIn, logoutUser } = useUserAuth();
  const { wallet } = useWallet();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<"login" | "signup">("login");
  const [profileOpen, setProfileOpen] = useState(false);

  const openLogin = () => {
    setModalTab("login");
    setModalOpen(true);
  };

  const walletBalance = wallet?.balance ?? 0;

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        data-ocid="header.user.auth.button"
        onClick={() => {
          if (isLoggedIn) {
            setProfileOpen(true);
          } else {
            openLogin();
          }
        }}
        className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold shadow-lg transition-all hover:scale-105"
        style={{
          background: "linear-gradient(135deg, #5f259f, #003087)",
          color: "#fff",
          boxShadow: "0 4px 20px rgba(95,37,159,0.4)",
        }}
      >
        <span>{isLoggedIn ? "👤" : "🔑"}</span>
        <span>
          {isLoggedIn
            ? `${currentUser?.name?.split(" ")[0] ?? "Account"} · ₹${walletBalance}`
            : "Login"}
        </span>
      </button>

      {/* New full-featured auth modal */}
      <UserAuthModal
        open={modalOpen && !isLoggedIn}
        defaultTab={modalTab}
        onClose={() => setModalOpen(false)}
      />

      {/* Profile dialog (shown when already logged in) */}
      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent
          className="max-w-md"
          data-ocid="user.profile.dialog"
          style={{
            background: "#0d1b2e",
            border: "1px solid rgba(95,37,159,0.5)",
            color: "#fff",
          }}
        >
          <DialogHeader>
            <DialogTitle style={{ color: "#00d4ff" }}>My Account</DialogTitle>
          </DialogHeader>

          <div className="py-4 space-y-4">
            <div
              className="flex items-center gap-4 p-4 rounded-xl"
              style={{
                background: "rgba(95,37,159,0.2)",
                border: "1px solid rgba(95,37,159,0.4)",
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                style={{
                  background: "linear-gradient(135deg, #5f259f, #003087)",
                }}
              >
                👤
              </div>
              <div className="min-w-0">
                <p className="font-bold text-white truncate">
                  {currentUser?.name}
                </p>
                <p className="text-xs truncate" style={{ color: "#8BA5BB" }}>
                  {currentUser?.email}
                </p>
                <p className="text-xs" style={{ color: "#8BA5BB" }}>
                  {currentUser?.phone}
                </p>
              </div>
            </div>

            {/* Wallet balance — clickable link to /wallet */}
            <button
              type="button"
              data-ocid="user.wallet.balance.link"
              className="flex items-center justify-between w-full p-4 rounded-xl text-left transition-all hover:brightness-110"
              style={{
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.25)",
              }}
              onClick={() => {
                setProfileOpen(false);
                window.open("/wallet", "_blank");
              }}
            >
              <div>
                <p
                  className="text-xs font-semibold"
                  style={{ color: "#8BA5BB" }}
                >
                  💼 मेरा वॉलेट / My Wallet
                </p>
                <p className="text-xl font-bold" style={{ color: "#00d4ff" }}>
                  ₹{walletBalance.toFixed(2)}
                </p>
                <p className="text-[10px] mt-0.5" style={{ color: "#4a5568" }}>
                  Click to open wallet →
                </p>
              </div>
              <span className="text-2xl">💳</span>
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                data-ocid="user.billhub.open.button"
                onClick={() => {
                  setProfileOpen(false);
                  window.open("/documents", "_blank");
                }}
                className="py-2.5 rounded-xl text-sm font-semibold transition-all hover:brightness-110"
                style={{
                  background: "linear-gradient(135deg, #5f259f, #003087)",
                  color: "#fff",
                }}
              >
                💳 Bill Payment Hub
              </button>
              <button
                type="button"
                data-ocid="user.profile.ecommerce.button"
                onClick={() => {
                  setProfileOpen(false);
                  window.open("/store", "_blank");
                }}
                className="py-2.5 rounded-xl text-sm font-semibold transition-all hover:brightness-110"
                style={{
                  background: "rgba(0,212,255,0.15)",
                  color: "#00d4ff",
                  border: "1px solid rgba(0,212,255,0.3)",
                }}
              >
                🛒 E-Commerce
              </button>
            </div>
            <button
              type="button"
              data-ocid="user.logout.button"
              onClick={() => {
                logoutUser();
                setProfileOpen(false);
              }}
              className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all hover:brightness-110"
              style={{
                background: "rgba(255,50,50,0.15)",
                color: "#ff5555",
                border: "1px solid rgba(255,50,50,0.3)",
              }}
            >
              🚪 Logout / Sign Out
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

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
      <UserAuthButton />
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

  return (
    <div className="min-h-screen" style={{ background: "#F5F7FA" }}>
      <Header
        activeSection="contact"
        onNavigate={handleNavigate}
        onCartOpen={() => {}}
      />
      <NextGenBanner />
      <main>
        <ContactPageContent />
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

// ---- Contact Page Full Content ----
interface ContactCertItem {
  id: string;
  url: string;
  title: string;
}
interface ContactSocial {
  whatsapp: string;
  youtube: string;
  instagram: string;
  facebook: string;
}

function ContactPageContent() {
  // Load all admin-editable data from localStorage
  const adminPhoto = localStorage.getItem("contactAdminPhoto") || "";
  const heroParagraph =
    localStorage.getItem("contactHeroParagraph") ||
    "Welcome to Manash PC World — now NextGen IT Hub, your trusted digital partner in Nalbari, Assam. We provide computer sales, repair services, government document assistance, and much more.";
  const aboutParagraph =
    localStorage.getItem("contactAboutParagraph") ||
    "Manash PC World, located in the heart of Nalbari, Assam, has been serving the local community with premium IT services since its inception. Our offline store, now operating as NextGen IT Hub, offers a wide range of computer hardware, software solutions, networking services, and government document assistance. We are officially authorised by leading national institutions including SBI, Airtel Payment Bank, Protean PAN, CSC, and Aadhaar, making us the most trusted IT service centre in Nalbari. Our mission is to bring cutting-edge technology and digital services to every household in Assam.";
  const mapsEmbed =
    localStorage.getItem("contactMapsEmbed") ||
    `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28646.16!2d91.4390!3d26.4490!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375a8c1c1c1c1c1c%3A0x9e9e9e9e9e9e9e9e!2sNalbari%2C%20Assam%20781335!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" width="100%" height="400" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;

  const social: ContactSocial = (() => {
    try {
      const s = localStorage.getItem("contactSocialLinks");
      if (s) return JSON.parse(s) as ContactSocial;
    } catch {
      /* ignore */
    }
    return { whatsapp: "", youtube: "", instagram: "", facebook: "" };
  })();

  const certificates: ContactCertItem[] = (() => {
    try {
      const s = localStorage.getItem("contactCertificates");
      if (s) return JSON.parse(s) as ContactCertItem[];
    } catch {
      /* ignore */
    }
    return [];
  })();

  // Email form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Service Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitting(true);
    setTimeout(() => {
      // Save to localStorage contactSubmissions
      try {
        const existing = JSON.parse(
          localStorage.getItem("contactSubmissions") || "[]",
        ) as object[];
        existing.unshift({
          ...formData,
          id: `sub_${Date.now()}`,
          date: new Date().toISOString(),
          isRead: false,
        });
        localStorage.setItem("contactSubmissions", JSON.stringify(existing));
      } catch {
        /* ignore */
      }
      setSubmitted(true);
      setSubmitting(false);
    }, 800);
  };

  return (
    <div>
      {/* ─── 1. HERO SECTION ─── */}
      <section
        className="py-16 px-4 sm:px-8"
        style={{
          background:
            "linear-gradient(135deg, #0B1F2E 0%, #0E2A40 60%, #1a3a55 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Hero text */}
            <div>
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5"
                style={{
                  background: "rgba(212,175,55,0.15)",
                  color: "#D4AF37",
                  border: "1px solid rgba(212,175,55,0.3)",
                }}
              >
                ✦ Our Offline Store
              </div>
              <h1 className="font-bold text-4xl sm:text-5xl text-white mb-2 leading-tight">
                Manash PC World
              </h1>
              <p
                className="text-lg font-semibold mb-6"
                style={{ color: "#D4AF37" }}
              >
                Our Offline Store — NextGen IT Hub
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: "#A8C0D6", maxWidth: "520px" }}
              >
                {heroParagraph}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                {social.whatsapp && (
                  <a
                    href={social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="contact.hero.whatsapp.button"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:scale-105"
                    style={{ background: "#25D366", color: "#fff" }}
                  >
                    📱 WhatsApp Us
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById("contact-form")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  data-ocid="contact.hero.message.button"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                    color: "#0B1F2E",
                  }}
                >
                  ✉️ Send a Message
                </button>
              </div>
            </div>
            {/* Right: Admin photo */}
            <div className="flex justify-center lg:justify-end">
              <div
                className="relative"
                style={{ width: "280px", height: "320px" }}
              >
                <div
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(212,175,55,0.3), rgba(212,175,55,0.05))",
                    border: "2px solid rgba(212,175,55,0.4)",
                  }}
                />
                {adminPhoto ? (
                  <img
                    src={adminPhoto}
                    alt="Admin / Owner"
                    className="relative z-10 w-full h-full object-cover rounded-3xl"
                    style={{ padding: "6px" }}
                  />
                ) : (
                  <div
                    className="relative z-10 w-full h-full flex flex-col items-center justify-center rounded-3xl gap-3"
                    style={{ padding: "6px" }}
                  >
                    <div className="text-6xl">👤</div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "#D4AF37" }}
                    >
                      Admin Photo
                    </p>
                    <p
                      className="text-xs text-center px-4"
                      style={{ color: "#8BA5BB" }}
                    >
                      Set from admin panel → Contact Page tab
                    </p>
                  </div>
                )}
                {/* Golden accent ring */}
                <div
                  className="absolute -inset-2 rounded-3xl -z-10"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(212,175,55,0.2), transparent)",
                    filter: "blur(12px)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. ABOUT SECTION ─── */}
      <section className="py-16 px-4 sm:px-8" style={{ background: "#fff" }}>
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5"
              style={{ background: "#EBF3FE", color: "#2874F0" }}
            >
              About Us
            </div>
            <h2
              className="font-bold text-3xl sm:text-4xl mb-6"
              style={{ color: "#0B1F2E" }}
            >
              NextGen IT Hub
              <span
                className="block text-xl font-normal mt-1"
                style={{ color: "#888" }}
              >
                Formally Manash PC World
              </span>
            </h2>
            <p
              className="text-base leading-relaxed"
              style={{ color: "#555", fontSize: "1.05rem" }}
            >
              {aboutParagraph}
            </p>
            {/* Quick stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-10">
              {[
                { value: "10+", label: "Years of Service" },
                { value: "5000+", label: "Happy Customers" },
                { value: "5", label: "Authorised Partners" },
                { value: "Nalbari", label: "Assam, India" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl p-4 text-center"
                  style={{ background: "#F5F8FF", border: "1px solid #E0EAFF" }}
                >
                  <div
                    className="font-bold text-2xl mb-1"
                    style={{ color: "#2874F0" }}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs" style={{ color: "#888" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. ACHIEVEMENTS / CERTIFICATES ─── */}
      {certificates.length > 0 && (
        <section
          className="py-16 px-4 sm:px-8"
          style={{ background: "#FFFDF4" }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
                style={{
                  background: "linear-gradient(135deg, #FFD700, #FFA500)",
                  color: "#0B1F2E",
                }}
              >
                ❆ Admin Achievements ❆
              </div>
              <h2
                className="font-bold text-3xl sm:text-4xl"
                style={{ color: "#0B1F2E" }}
              >
                Our Certificates & Achievements
              </h2>
              <p className="mt-3 text-base" style={{ color: "#666" }}>
                Official certifications and recognitions earned over the years
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  data-ocid={`contact.cert.${cert.id}.card`}
                  className="rounded-2xl overflow-hidden shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                  style={{ border: "1px solid #E8D98A", background: "#fff" }}
                >
                  <div className="aspect-video overflow-hidden bg-amber-50">
                    {cert.url ? (
                      <img
                        src={cert.url}
                        alt={cert.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl">
                        🏆
                      </div>
                    )}
                  </div>
                  <div className="px-4 py-3">
                    <p
                      className="font-semibold text-sm"
                      style={{ color: "#0B1F2E" }}
                    >
                      {cert.title || "Certificate"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── 4. GOOGLE MAPS ─── */}
      <section className="py-16 px-4 sm:px-8" style={{ background: "#F0F4F8" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
              style={{ background: "#E8F5E9", color: "#2E7D32" }}
            >
              📍 Find Us
            </div>
            <h2 className="font-bold text-3xl" style={{ color: "#0B1F2E" }}>
              Visit Our Store
            </h2>
            <p className="mt-2 text-base" style={{ color: "#666" }}>
              Nalbari, Assam — Come visit us in person
            </p>
          </div>
          <div
            className="rounded-2xl overflow-hidden shadow-lg"
            style={{ border: "2px solid #D4AF37" }}
            // biome-ignore lint/security/noDangerouslySetInnerHtml: admin-controlled maps embed
            dangerouslySetInnerHTML={{ __html: mapsEmbed }}
          />
        </div>
      </section>

      {/* ─── 5. SOCIAL LINKS ─── */}
      <section
        className="py-12 px-4 sm:px-8"
        style={{ background: "linear-gradient(135deg, #0B1F2E, #0E2A40)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-bold text-2xl text-white mb-2">
            Connect With Us
          </h2>
          <p className="text-sm mb-8" style={{ color: "#8BA5BB" }}>
            Follow us on social media to stay updated
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {social.whatsapp && (
              <a
                href={social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.social.whatsapp.button"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm text-white transition-all hover:scale-105 hover:brightness-110"
                style={{ background: "#25D366" }}
              >
                📱 WhatsApp
              </a>
            )}
            {social.youtube && (
              <a
                href={social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.social.youtube.button"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm text-white transition-all hover:scale-105 hover:brightness-110"
                style={{ background: "#FF0000" }}
              >
                ▶️ YouTube
              </a>
            )}
            {social.instagram && (
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.social.instagram.button"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm text-white transition-all hover:scale-105 hover:brightness-110"
                style={{
                  background:
                    "linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)",
                }}
              >
                📸 Instagram
              </a>
            )}
            {social.facebook && (
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.social.facebook.button"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm text-white transition-all hover:scale-105 hover:brightness-110"
                style={{ background: "#1877F2" }}
              >
                👍 Facebook
              </a>
            )}
            {!social.whatsapp &&
              !social.youtube &&
              !social.instagram &&
              !social.facebook && (
                <p className="text-sm" style={{ color: "#8BA5BB" }}>
                  Social links can be set by admin in Admin Panel → Contact Page
                  tab
                </p>
              )}
          </div>
        </div>
      </section>

      {/* ─── 6. EMAIL FORM ─── */}
      <section
        id="contact-form"
        className="py-16 px-4 sm:px-8"
        style={{ background: "#fff" }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
              style={{ background: "#EBF3FE", color: "#2874F0" }}
            >
              ✉️ Contact Form
            </div>
            <h2 className="font-bold text-3xl" style={{ color: "#0B1F2E" }}>
              Send Us a Message
            </h2>
            <p className="mt-2 text-base" style={{ color: "#666" }}>
              Fill in the form below and we'll get back to you as soon as
              possible
            </p>
          </div>

          {submitted ? (
            <div
              data-ocid="contact.form.success_state"
              className="rounded-2xl p-10 text-center"
              style={{ background: "#F0FFF4", border: "2px solid #86EFAC" }}
            >
              <div className="text-5xl mb-4">✅</div>
              <h3
                className="font-bold text-xl mb-2"
                style={{ color: "#166534" }}
              >
                Message Sent Successfully!
              </h3>
              <p className="text-sm" style={{ color: "#22C55E" }}>
                Thank you for reaching out. We will respond within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    subject: "Service Inquiry",
                    message: "",
                  });
                }}
                className="mt-5 px-6 py-2 rounded-xl text-sm font-semibold"
                style={{ background: "#22C55E", color: "#fff" }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              data-ocid="contact.form"
              onSubmit={handleSubmit}
              className="rounded-2xl p-8 space-y-5"
              style={{
                background: "#F7F9FC",
                border: "1px solid #E6ECF2",
                boxShadow: "0 4px 30px rgba(0,0,0,0.06)",
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="cf-name"
                    className="block text-sm font-semibold mb-1.5"
                    style={{ color: "#0B1F2E" }}
                  >
                    Full Name *
                  </label>
                  <input
                    id="cf-name"
                    data-ocid="contact.form.name.input"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="w-full rounded-xl px-4 py-2.5 text-sm border outline-none focus:ring-2 transition-all"
                    style={{
                      border: "1px solid #D0DCE8",
                      background: "#fff",
                      color: "#0B1F2E",
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="cf-email"
                    className="block text-sm font-semibold mb-1.5"
                    style={{ color: "#0B1F2E" }}
                  >
                    Email Address *
                  </label>
                  <input
                    id="cf-email"
                    data-ocid="contact.form.email.input"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, email: e.target.value }))
                    }
                    placeholder="your@email.com"
                    className="w-full rounded-xl px-4 py-2.5 text-sm border outline-none focus:ring-2 transition-all"
                    style={{
                      border: "1px solid #D0DCE8",
                      background: "#fff",
                      color: "#0B1F2E",
                    }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="cf-phone"
                    className="block text-sm font-semibold mb-1.5"
                    style={{ color: "#0B1F2E" }}
                  >
                    Phone Number
                  </label>
                  <input
                    id="cf-phone"
                    data-ocid="contact.form.phone.input"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, phone: e.target.value }))
                    }
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-xl px-4 py-2.5 text-sm border outline-none focus:ring-2 transition-all"
                    style={{
                      border: "1px solid #D0DCE8",
                      background: "#fff",
                      color: "#0B1F2E",
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="cf-subject"
                    className="block text-sm font-semibold mb-1.5"
                    style={{ color: "#0B1F2E" }}
                  >
                    Subject
                  </label>
                  <select
                    id="cf-subject"
                    data-ocid="contact.form.subject.select"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, subject: e.target.value }))
                    }
                    className="w-full rounded-xl px-4 py-2.5 text-sm border outline-none focus:ring-2 transition-all"
                    style={{
                      border: "1px solid #D0DCE8",
                      background: "#fff",
                      color: "#0B1F2E",
                    }}
                  >
                    <option>Service Inquiry</option>
                    <option>Support</option>
                    <option>Partnership</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label
                  htmlFor="cf-message"
                  className="block text-sm font-semibold mb-1.5"
                  style={{ color: "#0B1F2E" }}
                >
                  Message *
                </label>
                <textarea
                  id="cf-message"
                  data-ocid="contact.form.message.textarea"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((f) => ({ ...f, message: e.target.value }))
                  }
                  placeholder="Tell us how we can help you..."
                  className="w-full rounded-xl px-4 py-2.5 text-sm border outline-none focus:ring-2 transition-all resize-none"
                  style={{
                    border: "1px solid #D0DCE8",
                    background: "#fff",
                    color: "#0B1F2E",
                  }}
                />
              </div>
              <button
                data-ocid="contact.form.submit.button"
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl font-bold text-sm transition-all hover:brightness-110 disabled:opacity-60"
                style={{
                  background: "linear-gradient(135deg, #0B1F2E, #1a3a55)",
                  color: "#FFD700",
                }}
              >
                {submitting ? "⏳ Sending..." : "🚀 Send Message"}
              </button>
            </form>
          )}
        </div>
      </section>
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
  const isUdyam = path === "/udyam-registration";
  const isFassai = path === "/fassai-registration";
  const isWallet = path === "/wallet";

  return (
    <UserAuthProvider>
      <WalletProvider>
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
          ) : isUdyam ? (
            <UdyamRegistrationPage />
          ) : isFassai ? (
            <FassaiRegistrationPage />
          ) : isWallet ? (
            <UserWalletPage />
          ) : (
            <MainApp />
          )}
        </CartProvider>
      </WalletProvider>
    </UserAuthProvider>
  );
}
