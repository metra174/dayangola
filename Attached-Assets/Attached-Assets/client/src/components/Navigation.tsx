import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#hero" },
    { name: "Sobre", href: "#about" },
    { name: "Pacotes", href: "#packages" },
    { name: "Serviços", href: "#services" },
    { name: "Galeria", href: "#gallery" },
    { name: "Contato", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-300 px-4 md:px-8",
        isScrolled
          ? "bg-white/95 backdrop-blur-md py-4 shadow-sm text-secondary"
          : "bg-transparent py-6 text-white"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <img 
            src="https://i.imgur.com/q8agX1S.png" 
            alt="DayAngola Logo" 
            className={cn(
              "h-12 w-auto transition-all duration-300",
              isScrolled ? "brightness-0" : "brightness-0 invert"
            )}
          />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.href)}
              className={cn(
                "text-sm font-medium tracking-widest hover:text-primary transition-colors uppercase",
                isScrolled ? "text-secondary" : "text-white/90"
              )}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Social / Contact Icons Desktop */}
        <div className="hidden md:flex items-center space-x-4">
          <a href="#" className="hover:text-primary transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="https://wa.me/244925909642" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            <Phone className="w-5 h-5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={cn("w-6 h-6", isScrolled ? "text-secondary" : "text-white")} />
          ) : (
            <Menu className={cn("w-6 h-6", isScrolled ? "text-secondary" : "text-white")} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-secondary hover:text-primary py-2 text-sm uppercase tracking-widest font-medium border-b border-gray-50 last:border-0"
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4 flex items-center space-x-6 text-secondary">
                <a href="#" className="flex items-center space-x-2">
                  <Instagram className="w-5 h-5" /> <span>Instagram</span>
                </a>
                <a href="https://wa.me/244925909642" className="flex items-center space-x-2">
                  <Phone className="w-5 h-5" /> <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
