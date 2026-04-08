import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Brain,
  Briefcase,
  FileText,
  Home,
  Monitor,
  Music,
  Phone,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";

const DEFAULT_HERO_TITLE = "Your One-Stop";
const DEFAULT_HERO_HIGHLIGHT = "NextGen IT Hub";
const DEFAULT_HERO_SUB = "for Services, Jobs & More";
const DEFAULT_HERO_DESC =
  "Computer repairs, electronics store, government job alerts, document guidance, and AI-powered support — all under one roof.";

function getLocalHeroTitle(): string {
  try {
    return localStorage.getItem("siteHeroTitle") || DEFAULT_HERO_TITLE;
  } catch {
    return DEFAULT_HERO_TITLE;
  }
}

function getLocalHeroSubtitle(): string {
  try {
    return localStorage.getItem("siteHeroSubtitle") || DEFAULT_HERO_DESC;
  } catch {
    return DEFAULT_HERO_DESC;
  }
}

interface HeroProps {
  onNavigate: (section: string) => void;
  activeSection: string;
}

const NAV_TABS = [
  {
    id: "home",
    icon: Home,
    label: "Home",
    section: "home",
    isZubeen: false,
  },
  {
    id: "services",
    icon: Monitor,
    label: "IT Services",
    section: "services",
    isZubeen: false,
  },
  {
    id: "store",
    icon: ShoppingBag,
    label: "E-Commerce",
    section: "store",
    isZubeen: false,
  },
  {
    id: "jobs",
    icon: Briefcase,
    label: "Jobs Portal",
    section: "jobs",
    isZubeen: false,
  },
  {
    id: "documents",
    icon: FileText,
    label: "Gov Docs",
    section: "documents",
    isZubeen: false,
  },
  {
    id: "eforms",
    icon: BookOpen,
    label: "e-Forms",
    section: "documents",
    isZubeen: false,
  },
  {
    id: "ai-docu",
    icon: Brain,
    label: "AI Docu",
    section: "documents",
    isZubeen: false,
  },
  {
    id: "zubeen-garg",
    icon: Music,
    label: "Zubeen Garg",
    section: "zubeen-garg",
    isZubeen: true,
  },
  {
    id: "contact",
    icon: Phone,
    label: "Contact",
    section: "contact",
    isZubeen: false,
  },
];

export default function Hero({ onNavigate, activeSection }: HeroProps) {
  const heroTitle = getLocalHeroTitle();
  const heroSubtitle = getLocalHeroSubtitle();
  const goToZubeen = () => {
    window.location.assign("/zubeen-garg");
  };

  const handleTabClick = (tab: (typeof NAV_TABS)[0]) => {
    if (tab.isZubeen) {
      goToZubeen();
    } else {
      onNavigate(tab.section);
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center pt-16"
      style={{
        background:
          "linear-gradient(135deg, #061A2A 0%, #0B1F2E 50%, #0E3A5A 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6"
              style={{
                background: "rgba(31,182,178,0.15)",
                color: "#1FB6B2",
                border: "1px solid rgba(31,182,178,0.3)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              Trusted IT Partner in North East India
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              {heroTitle}
              <br />
              <span style={{ color: "#1FB6B2" }}>{DEFAULT_HERO_HIGHLIGHT}</span>
              <br />
              <span
                className="text-3xl sm:text-4xl font-bold"
                style={{ color: "#C7D2E0" }}
              >
                {DEFAULT_HERO_SUB}
              </span>
            </h1>

            <p
              className="text-base sm:text-lg mb-8 max-w-lg leading-relaxed"
              style={{ color: "#8BA5BB" }}
            >
              {heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-3">
              <Button
                data-ocid="hero.explore_store.button"
                onClick={() => onNavigate("store")}
                className="gap-2 font-semibold px-6 py-5 rounded-full"
                style={{ background: "#1FB6B2", color: "#fff" }}
              >
                <ShoppingBag size={17} />
                Explore Store
              </Button>
              <Button
                data-ocid="hero.browse_jobs.button"
                onClick={() => onNavigate("jobs")}
                variant="outline"
                className="gap-2 font-semibold px-6 py-5 rounded-full"
                style={{
                  borderColor: "rgba(31,182,178,0.5)",
                  color: "#C7D2E0",
                  background: "rgba(31,182,178,0.08)",
                }}
              >
                <Briefcase size={17} />
                Browse Jobs
              </Button>

              {/* Special Zubeen Garg Button */}
              <motion.button
                type="button"
                data-ocid="hero.zubeen_garg.button"
                onClick={goToZubeen}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2.5 px-6 py-3 rounded-full font-bold text-sm cursor-pointer"
                style={{
                  background:
                    "linear-gradient(135deg, #F59E0B, #D97706, #B45309)",
                  color: "#fff",
                  boxShadow:
                    "0 0 20px rgba(245,158,11,0.4), 0 4px 15px rgba(0,0,0,0.3)",
                  border: "1px solid rgba(245,158,11,0.6)",
                }}
              >
                <Music size={16} />
                <span>🎵 Zubeen Garg Tribute</span>
                <Sparkles size={14} style={{ color: "#FDE68A" }} />
              </motion.button>
            </div>
          </motion.div>

          {/* Right column – Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block"
          >
            <TechIllustration />
          </motion.div>
        </div>

        {/* Tab-by-Tab Navigation Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "#8BA5BB" }}
          >
            Explore All Sections
          </p>

          {/* Tab bar container */}
          <div
            className="p-2 rounded-2xl"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(31,182,178,0.2)",
              borderRadius: "16px",
            }}
          >
            {/* Scrollable tab row */}
            <div
              className="flex gap-1 overflow-x-auto"
              style={{ scrollbarWidth: "none" }}
              data-ocid="hero.nav.tab"
            >
              {NAV_TABS.map((tab, i) => {
                const isActive =
                  !tab.isZubeen &&
                  (tab.id === activeSection ||
                    (tab.section === activeSection &&
                      ["documents", "eforms", "ai-docu"].includes(tab.id) &&
                      activeSection === "documents"));

                return (
                  <motion.button
                    type="button"
                    key={tab.id}
                    data-ocid={`hero.nav.${tab.id}.tab`}
                    onClick={() => handleTabClick(tab)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 + i * 0.05 }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex-shrink-0 flex flex-col items-center gap-1.5 rounded-xl transition-all duration-200 cursor-pointer"
                    style={{
                      padding: "12px 16px",
                      minWidth: "80px",
                      ...(tab.isZubeen
                        ? {
                            background: "rgba(245,158,11,0.12)",
                            color: "#F59E0B",
                            border: "1px solid rgba(245,158,11,0.4)",
                            boxShadow: "0 0 12px rgba(245,158,11,0.15)",
                          }
                        : isActive
                          ? {
                              background: "rgba(31,182,178,0.15)",
                              color: "#1FB6B2",
                              border: "2px solid #1FB6B2",
                            }
                          : {
                              background: "transparent",
                              color: "#8BA5BB",
                              border: "1px solid transparent",
                            }),
                    }}
                  >
                    <tab.icon
                      size={tab.isZubeen ? 20 : 18}
                      style={{ flexShrink: 0 }}
                    />
                    <span
                      className="text-xs leading-tight text-center whitespace-nowrap"
                      style={{
                        fontWeight: tab.isZubeen || isActive ? 700 : 500,
                      }}
                    >
                      {tab.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TechIllustration() {
  return (
    <div className="relative w-full aspect-square max-w-sm mx-auto">
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <title>Technology illustration for NextGen IT Hub</title>
        <circle cx="200" cy="200" r="160" fill="rgba(31,182,178,0.05)" />
        <circle cx="200" cy="200" r="100" fill="rgba(31,182,178,0.08)" />
        <rect
          x="80"
          y="160"
          width="240"
          height="150"
          rx="12"
          fill="#1E3A52"
          stroke="#1FB6B2"
          strokeWidth="2"
        />
        <rect x="92" y="172" width="216" height="120" rx="6" fill="#0B1F2E" />
        <rect
          x="100"
          y="180"
          width="80"
          height="8"
          rx="4"
          fill="#1FB6B2"
          opacity="0.7"
        />
        <rect
          x="100"
          y="194"
          width="130"
          height="6"
          rx="3"
          fill="#8BA5BB"
          opacity="0.5"
        />
        <rect
          x="100"
          y="206"
          width="100"
          height="6"
          rx="3"
          fill="#8BA5BB"
          opacity="0.4"
        />
        <rect
          x="100"
          y="230"
          width="40"
          height="22"
          rx="6"
          fill="#1FB6B2"
          opacity="0.9"
        />
        <rect
          x="148"
          y="230"
          width="40"
          height="22"
          rx="6"
          fill="rgba(31,182,178,0.2)"
          stroke="#1FB6B2"
          strokeWidth="1"
        />
        <rect
          x="70"
          y="314"
          width="260"
          height="14"
          rx="7"
          fill="#1E3A52"
          stroke="#1FB6B2"
          strokeWidth="1"
        />
        <rect
          x="265"
          y="90"
          width="110"
          height="60"
          rx="10"
          fill="#1E3A52"
          stroke="rgba(31,182,178,0.4)"
          strokeWidth="1.5"
        />
        <rect
          x="278"
          y="103"
          width="50"
          height="6"
          rx="3"
          fill="#1FB6B2"
          opacity="0.8"
        />
        <rect
          x="278"
          y="115"
          width="80"
          height="4"
          rx="2"
          fill="#8BA5BB"
          opacity="0.5"
        />
        <rect
          x="278"
          y="125"
          width="60"
          height="4"
          rx="2"
          fill="#8BA5BB"
          opacity="0.4"
        />
        <rect
          x="20"
          y="110"
          width="100"
          height="55"
          rx="10"
          fill="#1E3A52"
          stroke="rgba(31,182,178,0.4)"
          strokeWidth="1.5"
        />
        <circle cx="40" cy="130" r="10" fill="rgba(31,182,178,0.2)" />
        <rect
          x="58"
          y="124"
          width="50"
          height="5"
          rx="2.5"
          fill="#1FB6B2"
          opacity="0.7"
        />
        <rect
          x="58"
          y="135"
          width="40"
          height="4"
          rx="2"
          fill="#8BA5BB"
          opacity="0.5"
        />
        <rect
          x="28"
          y="148"
          width="76"
          height="10"
          rx="5"
          fill="rgba(31,182,178,0.3)"
        />
        <rect
          x="155"
          y="50"
          width="90"
          height="45"
          rx="10"
          fill="#1E3A52"
          stroke="rgba(31,182,178,0.3)"
          strokeWidth="1.5"
        />
        <rect
          x="165"
          y="63"
          width="35"
          height="5"
          rx="2.5"
          fill="#1FB6B2"
          opacity="0.7"
        />
        <rect
          x="165"
          y="74"
          width="60"
          height="4"
          rx="2"
          fill="#8BA5BB"
          opacity="0.5"
        />
        <rect
          x="165"
          y="83"
          width="45"
          height="4"
          rx="2"
          fill="#8BA5BB"
          opacity="0.4"
        />
        <circle cx="250" cy="75" r="3" fill="#1FB6B2" opacity="0.6" />
        <circle cx="50" cy="100" r="3" fill="#1FB6B2" opacity="0.6" />
        <circle cx="360" cy="200" r="4" fill="#1FB6B2" opacity="0.4" />
        <circle cx="30" cy="260" r="3" fill="#1FB6B2" opacity="0.5" />
        <line
          x1="200"
          y1="160"
          x2="265"
          y2="120"
          stroke="rgba(31,182,178,0.2)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <line
          x1="80"
          y1="190"
          x2="120"
          y2="165"
          stroke="rgba(31,182,178,0.2)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      </svg>
    </div>
  );
}
