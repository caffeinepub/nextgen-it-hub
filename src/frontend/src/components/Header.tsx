import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Menu, Music, Search, ShoppingCart, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { useGetCart } from "../hooks/useQueries";

interface HeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onCartOpen: () => void;
}

const NAV_LINKS = [
  { id: "home", label: "Home", route: "/" },
  { id: "services", label: "IT Services", route: "/services" },
  { id: "store", label: "E-Commerce", route: "/store" },
  { id: "jobs", label: "Jobs Portal", route: "/jobs" },
  { id: "documents", label: "Gov Docs", route: "/documents" },
  { id: "contact", label: "Contact", route: "/contact" },
];

export default function Header({
  activeSection,
  onNavigate: _onNavigate,
  onCartOpen,
}: HeaderProps) {
  const { data: cartItems } = useGetCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [headerBg, setHeaderBg] = useState("#FFFFFF");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("siteThemeColors");
      if (saved) {
        const c = JSON.parse(saved) as Record<string, string>;
        if (c.headerBg) setHeaderBg(c.headerBg);
      }
    } catch (_e) {
      // ignore
    }
  }, []);

  const cartCount =
    cartItems?.reduce((acc, item) => acc + Number(item.quantity), 0) ?? 0;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNavLink = (link: (typeof NAV_LINKS)[0]) => {
    if (link.id === "home") {
      window.location.href = "/";
      return;
    }
    window.open(link.route, "_blank");
    setMobileOpen(false);
  };

  const goToAdmin = () => {
    window.location.assign("/admin");
  };

  const goToZubeen = () => {
    window.open("/zubeen-garg", "_blank");
  };

  const isDark =
    headerBg !== "#FFFFFF" &&
    headerBg.toLowerCase() !== "#fff" &&
    headerBg.toLowerCase() !== "white";
  const textColor = isDark ? "#FFFFFF" : "#212121";
  const mutedColor = isDark ? "rgba(255,255,255,0.7)" : "#666666";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-nav" : ""
      }`}
      style={{
        background: headerBg,
        borderBottom: "1px solid #E0E0E0",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          data-ocid="header.home.link"
          onClick={() => {
            window.location.href = "/";
          }}
          className="flex items-center gap-2.5 flex-shrink-0"
        >
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #2874F0, #1a56b0)",
            }}
          >
            <Zap size={18} className="text-white" />
          </div>
          <div className="hidden sm:block text-left">
            <div
              className="font-display font-bold text-base leading-tight"
              style={{ color: textColor }}
            >
              NextGen IT Hub
            </div>
            <div
              className="text-[10px] leading-tight"
              style={{ color: mutedColor }}
            >
              Formerly Manash PC World
            </div>
          </div>
        </button>

        {/* Center Nav */}
        <nav
          className="hidden lg:flex items-center gap-0.5"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              data-ocid={`nav.${link.id}.link`}
              onClick={() => handleNavLink(link)}
              className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all relative"
              style={{
                color: activeSection === link.id ? "#2874F0" : textColor,
                fontWeight: activeSection === link.id ? 700 : 500,
              }}
            >
              {link.label}
              {activeSection === link.id && (
                <span
                  className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                  style={{ background: "#2874F0" }}
                />
              )}
            </button>
          ))}
          {/* Zubeen Garg Nav Link */}
          <button
            type="button"
            data-ocid="nav.zubeen.link"
            onClick={goToZubeen}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold transition-all ml-1"
            style={{
              color: "#D97706",
              background: "rgba(251,191,36,0.1)",
              border: "1px solid rgba(251,191,36,0.3)",
            }}
          >
            <Music size={13} />
            Zubeen Garg
          </button>
        </nav>

        {/* Right Utilities */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="p-2 rounded-lg transition-colors hover:bg-gray-100"
            style={{ color: textColor }}
            aria-label="Search"
          >
            <Search size={18} />
          </button>

          {/* Cart */}
          <Button
            data-ocid="header.cart.button"
            onClick={onCartOpen}
            variant="outline"
            size="sm"
            className="relative gap-1.5 text-sm"
            style={{
              borderColor: "#2874F0",
              color: "#2874F0",
              background: "transparent",
            }}
          >
            <ShoppingCart size={15} />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <Badge
                className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-[10px] rounded-full"
                style={{ background: "#FB641B", color: "#fff" }}
              >
                {cartCount}
              </Badge>
            )}
          </Button>

          {/* Admin Link */}
          <Button
            data-ocid="header.admin.link"
            onClick={goToAdmin}
            variant="ghost"
            size="sm"
            className="hidden md:flex text-xs"
            style={{ color: mutedColor }}
          >
            Admin
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            data-ocid="header.menu.toggle"
            className="lg:hidden p-2"
            style={{ color: textColor }}
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div
          className="lg:hidden px-4 pb-4 border-t"
          style={{ background: headerBg, borderColor: "#E0E0E0" }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              data-ocid={`mobile.nav.${link.id}.link`}
              onClick={() => handleNavLink(link)}
              className="block w-full text-left py-2.5 text-sm font-medium border-b"
              style={{
                color: activeSection === link.id ? "#2874F0" : textColor,
                borderColor: "#E0E0E0",
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            data-ocid="mobile.nav.zubeen.link"
            className="block w-full text-left py-2.5 text-sm font-bold border-b"
            style={{ color: "#D97706", borderColor: "#E0E0E0" }}
            onClick={goToZubeen}
          >
            🎵 Zubeen Garg Tribute
          </button>
          <button
            type="button"
            className="block w-full text-left py-2.5 text-sm font-medium"
            style={{ color: mutedColor }}
            onClick={goToAdmin}
          >
            Admin Panel
          </button>
        </div>
      )}
    </header>
  );
}
