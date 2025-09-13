import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Shield, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2" onClick={closeMenu}>
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-trust bg-clip-text text-transparent">
              SecureFund
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/") ? "text-primary" : "text-foreground/80"
              }`}
            >
              Home
            </Link>
            <Link
              to="/donate"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/donate") ? "text-primary" : "text-foreground/80"
              }`}
            >
              Donate
            </Link>
            <Link
              to="/track"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/track") ? "text-primary" : "text-foreground/80"
              }`}
            >
              Track
            </Link>
            <Link
              to="/admin"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/admin") ? "text-primary" : "text-foreground/80"
              }`}
            >
              For NGOs
            </Link>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" size="sm" asChild>
              <Link to="/track">Track Donation</Link>
            </Button>
            <Button size="sm" className="btn-gradient" asChild>
              <Link to="/donate">Donate Now</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-4 py-6 space-y-4">
              <Link
                to="/"
                className={`block py-2 text-base font-medium transition-colors hover:text-primary ${
                  isActive("/") ? "text-primary" : "text-foreground/80"
                }`}
                onClick={closeMenu}
              >
                Home
              </Link>
              <Link
                to="/donate"
                className={`block py-2 text-base font-medium transition-colors hover:text-primary ${
                  isActive("/donate") ? "text-primary" : "text-foreground/80"
                }`}
                onClick={closeMenu}
              >
                Donate
              </Link>
              <Link
                to="/track"
                className={`block py-2 text-base font-medium transition-colors hover:text-primary ${
                  isActive("/track") ? "text-primary" : "text-foreground/80"
                }`}
                onClick={closeMenu}
              >
                Track
              </Link>
              <Link
                to="/admin"
                className={`block py-2 text-base font-medium transition-colors hover:text-primary ${
                  isActive("/admin") ? "text-primary" : "text-foreground/80"
                }`}
                onClick={closeMenu}
              >
                For NGOs
              </Link>
              
              <div className="pt-4 space-y-2">
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/track" onClick={closeMenu}>Track Donation</Link>
                </Button>
                <Button className="w-full btn-gradient" asChild>
                  <Link to="/donate" onClick={closeMenu}>Donate Now</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;