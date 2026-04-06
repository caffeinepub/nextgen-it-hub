import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(window.location.hostname);
  const [footerBg, setFooterBg] = useState("#181818");
  const [socialLinks, setSocialLinks] = useState({
    facebook: "#",
    twitter: "#",
    instagram: "#",
    linkedin: "#",
    youtube: "#",
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("siteThemeColors");
      if (saved) {
        const c = JSON.parse(saved) as Record<string, string>;
        if (c.footerBg) setFooterBg(c.footerBg);
      }
    } catch (_e) {
      // ignore
    }
    try {
      const links = localStorage.getItem("footerSocialLinks");
      if (links) {
        setSocialLinks(JSON.parse(links));
      }
    } catch (_e) {
      // ignore
    }
  }, []);

  const handleLinkClick = (section: string) => {
    if (section === "admin") {
      window.location.assign("/admin");
    } else {
      onNavigate(section);
    }
  };

  return (
    <footer
      id="contact"
      style={{
        background: footerBg,
        borderTop: "3px solid transparent",
        borderImage:
          "linear-gradient(90deg, transparent, #FFD700, #FFA500, #FFD700, transparent) 1",
      }}
    >
      {/* Golden top accent line */}
      <div
        style={{
          height: "2px",
          background:
            "linear-gradient(90deg, transparent 0%, #FFD700 30%, #FFA500 50%, #FFD700 70%, transparent 100%)",
          boxShadow:
            "0 0 12px rgba(255,215,0,0.5), 0 0 24px rgba(255,165,0,0.25)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #FFD700, #FFA500)",
                  boxShadow: "0 0 16px rgba(255,215,0,0.45)",
                }}
              >
                <Zap size={18} className="text-white" />
              </div>
              <div>
                <div
                  className="font-bold text-lg leading-tight"
                  style={{
                    background:
                      "linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFE066 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    filter: "drop-shadow(0 0 8px rgba(255,215,0,0.4))",
                    fontFamily: "inherit",
                    fontWeight: 800,
                    letterSpacing: "-0.01em",
                  }}
                >
                  NextGen IT Hub
                </div>
                <div
                  className="text-[10px]"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  Formerly Manash PC World
                </div>
              </div>
            </div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              Your trusted IT partner in North East India. Expert services,
              quality electronics, and complete digital solutions since 2010.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[
                {
                  icon: Facebook,
                  href: socialLinks.facebook,
                  label: "Facebook",
                },
                { icon: Twitter, href: socialLinks.twitter, label: "Twitter" },
                {
                  icon: Instagram,
                  href: socialLinks.instagram,
                  label: "Instagram",
                },
                {
                  icon: Linkedin,
                  href: socialLinks.linkedin,
                  label: "LinkedIn",
                },
                { icon: Youtube, href: socialLinks.youtube, label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 group"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.background = "rgba(255,215,0,0.18)";
                    el.style.border = "1px solid rgba(255,215,0,0.5)";
                    el.style.boxShadow = "0 0 10px rgba(255,215,0,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.background = "rgba(255,255,255,0.07)";
                    el.style.border = "1px solid rgba(255,255,255,0.1)";
                    el.style.boxShadow = "none";
                  }}
                >
                  <Icon size={15} style={{ color: "rgba(255,215,0,0.85)" }} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3
              className="font-semibold text-sm mb-5 uppercase tracking-wider"
              style={{
                background: "linear-gradient(135deg, #FFD700, #FFA500)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Computer Repair",
                "Networking Solutions",
                "Software Installation",
                "Data Recovery",
                "CCTV Installation",
                "Web Design",
                "IT Consulting",
                "Cybersecurity",
              ].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => window.open("/services", "_blank")}
                    className="text-sm transition-colors text-left"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#FFD700";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "rgba(255,255,255,0.5)";
                    }}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="font-semibold text-sm mb-5 uppercase tracking-wider"
              style={{
                background: "linear-gradient(135deg, #FFD700, #FFA500)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "Home", section: "home" },
                { label: "E-Commerce Store", section: "store" },
                { label: "Jobs Portal", section: "jobs" },
                { label: "Gov Document Hub", section: "documents" },
                { label: "IT Services", section: "services" },
                { label: "Admin Panel", section: "admin" },
              ].map(({ label, section }) => (
                <li key={label}>
                  <button
                    type="button"
                    data-ocid={`footer.${section}.link`}
                    onClick={() => handleLinkClick(section)}
                    className="text-sm transition-colors text-left"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#FFD700";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "rgba(255,255,255,0.5)";
                    }}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="font-semibold text-sm mb-5 uppercase tracking-wider"
              style={{
                background: "linear-gradient(135deg, #FFD700, #FFA500)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Contact Us
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin
                  size={15}
                  style={{ color: "#FFD700", marginTop: "2px", flexShrink: 0 }}
                />
                <span
                  className="text-sm"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  Main Market Road, Itanagar,
                  <br />
                  Arunachal Pradesh — 791111
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} style={{ color: "#FFD700", flexShrink: 0 }} />
                <a
                  href="tel:+919876543210"
                  className="text-sm transition-colors"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "#FFD700";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "rgba(255,255,255,0.6)";
                  }}
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} style={{ color: "#FFD700", flexShrink: 0 }} />
                <a
                  href="mailto:info@nextgenithub.in"
                  className="text-sm transition-colors"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "#FFD700";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "rgba(255,255,255,0.6)";
                  }}
                >
                  info@nextgenithub.in
                </a>
              </li>
              <li
                className="rounded-xl p-3"
                style={{
                  background: "rgba(255,215,0,0.07)",
                  border: "1px solid rgba(255,215,0,0.2)",
                }}
              >
                <div
                  className="text-xs font-semibold mb-1"
                  style={{ color: "#FFD700" }}
                >
                  Business Hours
                </div>
                <div
                  className="text-xs"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  Mon – Sat: 9:00 AM – 7:00 PM
                </div>
                <div
                  className="text-xs"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  Sunday: 10:00 AM – 4:00 PM
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Golden divider */}
        <div
          className="mt-12"
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(255,215,0,0.4), rgba(255,165,0,0.5), rgba(255,215,0,0.4), transparent)",
            boxShadow: "0 0 8px rgba(255,215,0,0.2)",
          }}
        />

        {/* Bottom bar */}
        <div className="mt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
              &copy; {year}{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #FFD700, #FFA500)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontWeight: 600,
                }}
              >
                NextGen IT Hub
              </span>{" "}
              (Formerly Manash PC World). All rights reserved.
            </p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors"
                style={{ color: "#FFD700" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#FFA500";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#FFD700";
                }}
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
