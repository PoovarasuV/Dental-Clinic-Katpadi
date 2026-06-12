import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import logoPath from "@assets/Screenshot_2026-06-12_at_10,04,09_AM-Picsart-BackgroundRemover_1781238988041.png";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "SERVICES", href: "/services" },
  { label: "GALLERY", href: "/gallery" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0 });
  }, [location]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              Mon – Sat: 9:30 AM – 8:30 PM
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Dharapadvedu, Katpadi, Vellore
            </span>
          </div>
          <div className="flex items-center gap-2 font-semibold">
            <Phone className="w-4 h-4 text-secondary" />
            Call us: 95009 91191
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/98 shadow-md py-1 backdrop-blur-sm" : "bg-white py-2"
        }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center gap-4">
          {/* Logo + Clinic Name */}
          <Link href="/" className="flex items-center gap-2 cursor-pointer group flex-shrink-0" data-testid="link-home-logo">
            <motion.img
              src={logoPath}
              alt="Sai Kamatchi Dental Clinic Logo"
              className="h-14 w-auto object-contain"
              whileHover={{ scale: 1.07, rotate: -3 }}
              transition={{ type: "spring", stiffness: 300 }}
              data-testid="img-logo"
            />
            <div className="hidden sm:block leading-tight">
              <p className="font-serif font-extrabold text-primary text-[14px] leading-snug tracking-wide uppercase">
                Sai Kamatchi
              </p>
              <p className="font-serif font-extrabold text-primary text-[14px] leading-snug tracking-wide uppercase">
                Dental Clinic
              </p>
              <p className="text-[11px] text-secondary font-semibold tracking-widest uppercase">
                Root Canal & Implant Centre
              </p>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6 font-semibold text-[13px] tracking-wide text-foreground">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative pb-1 transition-colors hover:text-primary ${
                  location === link.href
                    ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-secondary after:rounded-full"
                    : ""
                }`}
                data-testid={`link-nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/#contact">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Button
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold rounded-full px-5 tracking-wide text-[12px] whitespace-nowrap"
                  data-testid="button-book-nav"
                >
                  BOOK APPOINTMENT
                </Button>
              </motion.div>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-primary ml-auto"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 bg-white shadow-lg border-t py-4 px-6 flex flex-col gap-3 md:hidden z-50"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-2 font-bold text-sm tracking-wide border-b border-border last:border-0 hover:text-primary ${
                    location === link.href ? "text-primary" : ""
                  }`}
                  data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/#contact">
                <Button className="w-full bg-secondary text-secondary-foreground font-bold tracking-wide mt-2" data-testid="button-book-mobile">
                  BOOK APPOINTMENT
                </Button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
