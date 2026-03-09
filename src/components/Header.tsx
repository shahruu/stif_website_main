import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import stifLogo from "@/assets/stif-logo.svg";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About STIF", to: "/about" },
  { label: "Membership", to: "/pricing" },
  { label: "Insight Hub", to: "/insight-hub" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur border-b border-border">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-1">
          <img src={stifLogo} alt="STIF logo" className="h-12 w-auto md:h-14" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.to
                  ? "text-primary border-b-2 border-primary pb-0.5"
                  : "text-foreground/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-5">
            <Link to="/join">Join our mission</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="block text-sm font-medium text-foreground/80 hover:text-primary py-2"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="w-full bg-primary text-primary-foreground mt-2">
            <Link to="/join" onClick={() => setMobileOpen(false)}>Join our mission</Link>
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;
