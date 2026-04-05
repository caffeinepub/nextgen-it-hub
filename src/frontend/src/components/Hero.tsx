import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Briefcase,
  CreditCard,
  FileText,
  Monitor,
  Music,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onNavigate: (section: string) => void;
}

const SECTION_CARDS = [
  {
    icon: Briefcase,
    label: "Job Updates",
    desc: "Govt & private job alerts",
    section: "jobs",
    count: "10+ Jobs",
    color: "#1FB6B2",
    bg: "rgba(31,182,178,0.15)",
  },
  {
    icon: Brain,
    label: "AI Documents",
    desc: "AI-powered doc assistance",
    section: "documents",
    count: "Smart Guides",
    color: "#6366F1",
    bg: "rgba(99,102,241,0.15)",
  },
  {
    icon: CreditCard,
    label: "Govt ID Portal",
    desc: "Aadhaar, PAN, Passport & more",
    section: "documents",
    count: "500+ Docs",
    color: "#10B981",
    bg: "rgba(16,185,129,0.15)",
  },
  {
    icon: ShoppingBag,
    label: "E-Commerce",
    desc: "Laptops, desktops & more",
    section: "store",
    count: "12+ Products",
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.15)",
  },
];

export default function Hero({ onNavigate }: HeroProps) {
  const goToZubeen = () => {
    window.location.assign("/zubeen-garg");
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
              Your One-Stop
              <br />
              <span style={{ color: "#1FB6B2" }}>NextGen IT Hub</span>
              <br />
              <span
                className="text-3xl sm:text-4xl font-bold"
                style={{ color: "#C7D2E0" }}
              >
                for Services, Jobs & More
              </span>
            </h1>

            <p
              className="text-base sm:text-lg mb-8 max-w-lg leading-relaxed"
              style={{ color: "#8BA5BB" }}
            >
              Computer repairs, electronics store, government job alerts,
              document guidance, and AI-powered support — all under one roof.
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

        {/* Section Navigation Preview Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <p
            className="text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ color: "#8BA5BB" }}
          >
            Quick Navigation
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {SECTION_CARDS.map((card, i) => (
              <motion.button
                type="button"
                key={card.label}
                data-ocid={`hero.nav.${card.section}.card`}
                onClick={() => onNavigate(card.section)}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group text-left rounded-2xl border transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  borderColor: `${card.color}33`,
                  padding: "16px",
                  minHeight: "100px",
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: card.bg }}
                >
                  <card.icon size={18} style={{ color: card.color }} />
                </div>
                <div className="text-sm font-semibold text-white mb-0.5 leading-tight">
                  {card.label}
                </div>
                <div className="text-[11px] mb-2" style={{ color: "#8BA5BB" }}>
                  {card.desc}
                </div>
                <div
                  className="flex items-center gap-1 text-[11px] font-medium"
                  style={{ color: card.color }}
                >
                  {card.count} <ArrowRight size={10} />
                </div>
              </motion.button>
            ))}

            {/* Special Zubeen Garg Card */}
            <motion.button
              type="button"
              data-ocid="hero.nav.zubeen.card"
              onClick={goToZubeen}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + 4 * 0.08 }}
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="group text-left rounded-2xl border transition-all duration-200 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(180,83,9,0.1))",
                borderColor: "rgba(245,158,11,0.5)",
                padding: "16px",
                minHeight: "100px",
                boxShadow: "0 0 15px rgba(245,158,11,0.15)",
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                style={{ background: "rgba(245,158,11,0.2)" }}
              >
                <Music size={18} style={{ color: "#F59E0B" }} />
              </div>
              <div className="text-sm font-bold text-white mb-0.5 leading-tight">
                Zubeen Garg
              </div>
              <div className="text-[11px] mb-2" style={{ color: "#FDE68A" }}>
                Voice of Assam Tribute
              </div>
              <div
                className="flex items-center gap-1 text-[11px] font-bold"
                style={{ color: "#F59E0B" }}
              >
                <Sparkles size={10} /> 40,000+ Songs
              </div>
            </motion.button>
          </div>
        </motion.div>

        {/* Original Overview cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8"
        >
          {[
            {
              icon: Monitor,
              label: "IT Services",
              desc: "Expert repairs & solutions",
              section: "services",
              count: "8+ Services",
            },
            {
              icon: Briefcase,
              label: "Jobs Portal",
              desc: "Govt & private job alerts",
              section: "jobs",
              count: "10+ Jobs",
            },
            {
              icon: ShoppingBag,
              label: "E-Commerce",
              desc: "Laptops, desktops & more",
              section: "store",
              count: "12+ Products",
            },
            {
              icon: FileText,
              label: "Gov Docs",
              desc: "Document guidance hub",
              section: "documents",
              count: "30+ Guides",
            },
          ].map((card, i) => (
            <button
              type="button"
              key={card.section}
              data-ocid={`hero.overview.${card.section}.card`}
              onClick={() => onNavigate(card.section)}
              className="group text-left p-4 rounded-2xl border transition-all duration-200 hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.05)",
                borderColor: "rgba(31,182,178,0.2)",
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                style={{ background: "rgba(31,182,178,0.15)" }}
              >
                <card.icon size={18} style={{ color: "#1FB6B2" }} />
              </div>
              <div className="text-sm font-semibold text-white mb-0.5">
                {card.label}
              </div>
              <div className="text-xs" style={{ color: "#8BA5BB" }}>
                {card.desc}
              </div>
              <div
                className="flex items-center gap-1 mt-2 text-xs font-medium"
                style={{ color: "#1FB6B2" }}
              >
                {card.count} <ArrowRight size={11} />
              </div>
            </button>
          ))}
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
