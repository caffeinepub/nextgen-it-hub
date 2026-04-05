import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Menu, Music, Search, ShoppingCart, User, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetCart } from "../hooks/useQueries";

interface HeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onCartOpen: () => void;
}

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "services", label: "IT Services" },
  { id: "store", label: "E\u2011Commerce" },
  { id: "jobs", label: "Jobs Portal" },
  { id: "documents", label: "Gov Docs" },
  { id: "contact", label: "Contact" },
];

export default function Header({
  activeSection,
  onNavigate,
  onCartOpen,
}: HeaderProps) {
  const { identity, login, clear, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const { data: cartItems } = useGetCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const cartCount =
    cartItems?.reduce((acc, item) => acc + Number(item.quantity), 0) ?? 0;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (section: string) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  const goToAdmin = () => {
    window.location.assign("/admin");
  };

  const goToZubeen = () => {
    window.location.assign("/zubeen-garg");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-nav" : ""
      }`}
      style={{ background: "#0B1F2E" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          data-ocid="header.home.link"
          onClick={() => handleNav("home")}
          className="flex items-center gap-2.5 flex-shrink-0"
        >
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #1FB6B2, #14B8A6)",
            }}
          >
            <Zap size={18} className="text-white" />
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-white font-display font-bold text-base leading-tight">
              NextGen IT Hub
            </div>
            <div
              className="text-[10px] leading-tight"
              style={{ color: "#8BA5BB" }}
            >
              Formerly Manash PC World
            </div>
          </div>
        </button>

        {/* Center Nav */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              data-ocid={`nav.${link.id}.link`}
              onClick={() => handleNav(link.id)}
              className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
              style={{
                color: activeSection === link.id ? "#1FB6B2" : "#C7D2E0",
                borderBottom:
                  activeSection === link.id
                    ? "2px solid #1FB6B2"
                    : "2px solid transparent",
              }}
            >
              {link.label}
            </button>
          ))}
          {/* Zubeen Garg Nav Link */}
          <button
            type="button"
            data-ocid="nav.zubeen.link"
            onClick={goToZubeen}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold transition-all"
            style={{
              color: "#F59E0B",
              background: "rgba(245,158,11,0.08)",
              border: "1px solid rgba(245,158,11,0.25)",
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
            className="p-2 rounded-lg transition-colors"
            style={{ color: "#C7D2E0" }}
            aria-label="Search"
          >
            <Search size={18} />
          </button>

          {/* Sign In */}
          {isInitializing ? (
            <div
              className="w-20 h-8 rounded-lg animate-pulse"
              style={{ background: "#1E3A52" }}
            />
          ) : identity ? (
            <Button
              data-ocid="header.signout.button"
              onClick={clear}
              size="sm"
              variant="ghost"
              className="text-sm gap-1.5"
              style={{ color: "#C7D2E0" }}
            >
              <User size={15} />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          ) : (
            <Button
              data-ocid="header.signin.button"
              onClick={login}
              disabled={isLoggingIn}
              size="sm"
              variant="ghost"
              className="text-sm gap-1.5"
              style={{ color: "#C7D2E0" }}
            >
              <User size={15} />
              <span className="hidden sm:inline">
                {isLoggingIn ? "Signing in..." : "Sign In"}
              </span>
            </Button>
          )}

          {/* Cart */}
          <Button
            data-ocid="header.cart.button"
            onClick={onCartOpen}
            variant="outline"
            size="sm"
            className="relative gap-1.5 text-sm"
            style={{
              borderColor: "#1FB6B2",
              color: "#1FB6B2",
              background: "transparent",
            }}
          >
            <ShoppingCart size={15} />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <Badge
                className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-[10px] rounded-full"
                style={{ background: "#1FB6B2", color: "#fff" }}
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
            style={{ color: "#8BA5BB" }}
          >
            Admin
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            data-ocid="header.menu.toggle"
            className="lg:hidden p-2"
            style={{ color: "#C7D2E0" }}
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
          style={{ background: "#0B1F2E", borderColor: "#1E3A52" }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              data-ocid={`mobile.nav.${link.id}.link`}
              onClick={() => handleNav(link.id)}
              className="block w-full text-left py-2.5 text-sm font-medium border-b"
              style={{
                color: activeSection === link.id ? "#1FB6B2" : "#C7D2E0",
                borderColor: "#1E3A52",
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            data-ocid="mobile.nav.zubeen.link"
            className="block w-full text-left py-2.5 text-sm font-bold border-b"
            style={{ color: "#F59E0B", borderColor: "#1E3A52" }}
            onClick={goToZubeen}
          >
            🎵 Zubeen Garg Tribute
          </button>
          <button
            type="button"
            className="block w-full text-left py-2.5 text-sm font-medium"
            style={{ color: "#8BA5BB" }}
            onClick={goToAdmin}
          >
            Admin Panel
          </button>
        </div>
      )}
    </header>
  );
}
