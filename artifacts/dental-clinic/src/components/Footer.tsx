import { Link } from "wouter";
import { Phone, MapPin, Instagram } from "lucide-react";
import logoPath from "@assets/Screenshot_2026-06-12_at_10,04,09_AM-Picsart-BackgroundRemover_1781238988041.png";

export default function Footer() {
  return (
    <footer className="bg-[#111] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <img
                src={logoPath}
                alt="Sai Kamatchi Dental Clinic"
                className="h-16 w-auto object-contain"
                data-testid="img-footer-logo"
              />
              <div>
                <p className="font-serif font-extrabold text-white text-base uppercase leading-tight tracking-wide">
                  Sai Kamatchi
                </p>
                <p className="font-serif font-extrabold text-white text-base uppercase leading-tight tracking-wide">
                  Dental Clinic
                </p>
                <p className="text-secondary text-[9px] font-semibold tracking-widest uppercase mt-0.5">
                  Root Canal & Implant Centre
                </p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-sm text-sm">
              A premier Root Canal and Implant Centre dedicated to providing expert, painless, and compassionate dental care in Vellore.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Our Services", href: "/services" },
                { label: "Gallery", href: "/gallery" },
                { label: "Contact Us", href: "/#contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-secondary transition-colors"
                    data-testid={`link-footer-${item.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span>
                  No. 2, Malar Complex, Vellore – Chennai Rd, near Chittoor Bus Stand,
                  Dharapadvedu, Katpadi, Vellore, Tamil Nadu 632007
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <a href="tel:9500991191" className="hover:text-secondary transition-colors">
                  95009 91191
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-secondary shrink-0" />
                <a
                  href="https://www.instagram.com/skdc.15/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                >
                  @skdc.15
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-secondary shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>Mon – Sat: 9:30 AM – 8:30 PM</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0" />
                <a
                  href="https://maps.app.goo.gl/pUz34aEoywFQKQPR9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors underline underline-offset-2"
                >
                  View on Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-gray-500">
            © {new Date().getFullYear()} Sai Kamatchi Dental Clinic. All rights reserved.
          </p>
          <p className="text-gray-500">
            Developed By <span className="text-white font-semibold">Fenzo Web Design</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
