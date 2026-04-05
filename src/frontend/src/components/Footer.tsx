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

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(window.location.hostname);

  const handleLinkClick = (section: string) => {
    if (section === "admin") {
      window.location.assign("/admin");
    } else {
      onNavigate(section);
    }
  };

  return (
    <footer id="contact" style={{ background: "#0B1F2E" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #1FB6B2, #14B8A6)",
                }}
              >
                <Zap size={18} className="text-white" />
              </div>
              <div>
                <div className="text-white font-display font-bold text-base leading-tight">
                  NextGen IT Hub
                </div>
                <div className="text-[10px]" style={{ color: "#8BA5BB" }}>
                  Formerly Manash PC World
                </div>
              </div>
            </div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "#8BA5BB" }}
            >
              Your trusted IT partner in North East India. Expert services,
              quality electronics, and complete digital solutions since 2010.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Youtube, href: "#", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                >
                  <Icon size={15} style={{ color: "#C7D2E0" }} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3
              className="font-semibold text-sm mb-5 uppercase tracking-wider"
              style={{ color: "#1FB6B2" }}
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
                    onClick={() => onNavigate("services")}
                    className="text-sm transition-colors hover:text-white text-left"
                    style={{ color: "#8BA5BB" }}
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
              style={{ color: "#1FB6B2" }}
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
                    className="text-sm transition-colors hover:text-white text-left"
                    style={{ color: "#8BA5BB" }}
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
              style={{ color: "#1FB6B2" }}
            >
              Contact Us
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin
                  size={15}
                  style={{ color: "#1FB6B2", marginTop: "2px", flexShrink: 0 }}
                />
                <span className="text-sm" style={{ color: "#8BA5BB" }}>
                  Main Market Road, Itanagar,
                  <br />
                  Arunachal Pradesh – 791111
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} style={{ color: "#1FB6B2", flexShrink: 0 }} />
                <a
                  href="tel:+919864000000"
                  className="text-sm hover:text-white transition-colors"
                  style={{ color: "#8BA5BB" }}
                >
                  +91 98640-00000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} style={{ color: "#1FB6B2", flexShrink: 0 }} />
                <a
                  href="mailto:info@nextgenithuib.in"
                  className="text-sm hover:text-white transition-colors"
                  style={{ color: "#8BA5BB" }}
                >
                  info@nextgenithuib.in
                </a>
              </li>
            </ul>

            <div
              className="mt-6 p-3 rounded-xl"
              style={{
                background: "rgba(31,182,178,0.08)",
                border: "1px solid rgba(31,182,178,0.2)",
              }}
            >
              <div
                className="text-xs font-semibold mb-1"
                style={{ color: "#1FB6B2" }}
              >
                Business Hours
              </div>
              <div className="text-xs" style={{ color: "#8BA5BB" }}>
                Mon – Sat: 9:00 AM – 7:00 PM
              </div>
              <div className="text-xs" style={{ color: "#8BA5BB" }}>
                Sunday: 10:00 AM – 4:00 PM
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="mt-12 pt-6 border-t"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs" style={{ color: "#8BA5BB" }}>
              &copy; {year} NextGen IT Hub (Formerly Manash PC World). All
              rights reserved.
            </p>
            <p className="text-xs" style={{ color: "#8BA5BB" }}>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                style={{ color: "#1FB6B2" }}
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
