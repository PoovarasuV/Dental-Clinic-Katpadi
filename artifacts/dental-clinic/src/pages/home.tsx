import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  Phone,
  MapPin,
  Clock,
  Star,
  CheckCircle2,
  ArrowRight,
  Activity,
  Shield,
  Award,
  Stethoscope,
  Smile,
  Zap,
  ClipboardCheck,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import clinicDesk from "@assets/image_1781237164714.png";
import clinicLobby from "@assets/image_1781237170602.png";
import clinicTreatment from "@assets/image_1781237178533.png";
import clinicDesk2 from "@assets/image_1781237189027.png";
import client1 from "@assets/image_1781241277210.png";
import client2 from "@assets/image_1781241282851.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const services = [
  { title: "Root Canal Treatment", desc: "Painless RCT by our specialist — 3000+ cases.", icon: Activity },
  { title: "Dental Implants", desc: "Permanent, natural-looking tooth replacement.", icon: Shield },
  { title: "Teeth Whitening", desc: "Professional whitening for a brighter smile.", icon: Star },
  { title: "Crown & Bridge", desc: "Durable restorations for damaged or missing teeth.", icon: Award },
  { title: "Tooth Extraction", desc: "Safe removal including wisdom teeth.", icon: Stethoscope },
  { title: "Orthodontics", desc: "Braces and aligners to straighten your smile.", icon: Smile },
  { title: "Scaling & Polishing", desc: "Deep cleaning for healthy gums.", icon: Zap },
  { title: "Complete Checkup", desc: "Comprehensive exam to prevent future issues.", icon: ClipboardCheck },
];

const faqs = [
  {
    q: "What makes Sai Kamatchi Dental Clinic different from other clinics?",
    a: "We are led by Dr. Sanjai, a specialist Consultant Endodontist with a Fellowship in Dental Surgery (FDS) and over 3,000 successful root canal treatments. Unlike general dental clinics, we bring specialist-level expertise directly to Vellore — so you don't have to travel far for high-quality, painless dental care.",
  },
  {
    q: "Is root canal treatment painful?",
    a: "No. Modern root canal treatment performed by our specialist is virtually painless. With advanced local anaesthesia and rotary endodontic techniques, most patients are surprised at how comfortable the procedure is — often comparing it to a simple filling.",
  },
  {
    q: "How do I know if I need a root canal?",
    a: "Common signs include persistent toothache, sensitivity to hot or cold that lingers, swelling or tenderness around the gum, tooth discolouration, or a recurring pimple on the gum. However, some infected teeth show no symptoms at all — which is why regular checkups are so important.",
  },
  {
    q: "Do you offer dental implants, and how long do they last?",
    a: "Yes, we offer full dental implant treatment. A titanium implant post is placed into the jaw and topped with a custom crown. With proper oral hygiene and regular checkups, dental implants can last a lifetime — making them the most permanent and natural-looking solution for missing teeth.",
  },
  {
    q: "How often should I visit the dentist?",
    a: "We recommend a dental checkup every 6 months. Regular visits allow us to catch small problems before they become large, expensive ones. Many conditions — including early gum disease and cavities — have no symptoms until they are advanced, making routine care essential.",
  },
  {
    q: "Can I walk in without an appointment?",
    a: "Yes, walk-ins are welcome at Sai Kamatchi Dental Clinic. However, calling ahead at 95009 91191 or booking through our website ensures you get the earliest available slot and minimises waiting time. We are open Monday to Saturday, 9:30 AM to 8:30 PM.",
  },
];

function HomeFaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-2xl border transition-all duration-200 overflow-hidden ${open ? "border-primary/40 shadow-md" : "border-border"}`}>
      <button
        className="w-full flex justify-between items-center px-6 py-5 text-left font-semibold text-foreground hover:bg-accent/30 transition-colors"
        onClick={() => setOpen(!open)}
        data-testid={`home-faq-${q.slice(0, 20).replace(/\s/g, "-")}`}
      >
        <span className="pr-4">{q}</span>
        {open
          ? <ChevronUp className="w-5 h-5 text-primary shrink-0" />
          : <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-muted-foreground leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans">
      <Navbar />

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative bg-muted overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src={clinicLobby}
            alt="Clinic Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/40" />
        </div>

        <div className="container mx-auto px-4 py-24 md:py-36 relative z-10 flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 space-y-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="space-y-6"
            >
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border text-sm font-medium"
                whileHover={{ scale: 1.04 }}
              >
                {/* Google G icon */}
                <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-label="Google">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <div className="flex text-secondary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-muted-foreground font-semibold">5.0 Google Rating</span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight"
              >
                Expert Dental Care
                <br />
                <span className="text-primary">You Can Trust.</span>
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-lg">
                Vellore's premier Root Canal and Implant Centre led by Dr. Sanjai. Experience
                painless, modern dentistry in a warm and welcoming environment.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-2">
                <Button
                  size="lg"
                  className="rounded-full px-8 text-base bg-primary hover:bg-primary/90"
                  onClick={scrollToContact}
                  data-testid="button-hero-book"
                >
                  Book Appointment <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Link href="/services">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 text-base border-primary text-primary hover:bg-primary/5"
                    data-testid="button-hero-services"
                  >
                    Our Services
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
            >
              <img
                src={clinicTreatment}
                alt="Modern Dental Treatment Room"
                className="w-full h-auto object-cover aspect-[4/3]"
                data-testid="img-hero-treatment"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-xl p-4 shadow-lg flex items-center justify-between">
                <div className="text-center">
                  <p className="font-bold font-serif text-primary text-lg">3000+</p>
                  <p className="text-xs font-medium text-muted-foreground">Successful RCTs</p>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <p className="font-bold font-serif text-primary text-lg">Advanced</p>
                  <p className="text-xs font-medium text-muted-foreground">Equipment</p>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <p className="font-bold font-serif text-primary text-lg">Painless</p>
                  <p className="text-xs font-medium text-muted-foreground">Procedures</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── About Teaser ─────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="md:w-1/2 relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl z-10">
                <img
                  src={clinicDesk}
                  alt="Dr. Sanjai Consultation"
                  className="w-full h-auto object-cover"
                  data-testid="img-about-desk"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-accent rounded-full -z-10" />
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-secondary/20 rounded-full -z-10" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="md:w-1/2 space-y-6"
            >
              <motion.div variants={fadeInUp}>
                <p className="text-secondary font-bold tracking-wider uppercase text-sm mb-2">
                  Meet The Specialist
                </p>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                  Dr. Sanjai{" "}
                  <span className="text-xl font-sans font-normal text-muted-foreground">
                    BDS, FDS
                  </span>
                </h2>
              </motion.div>

              <motion.div variants={fadeInUp} className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  A Consultant Endodontist across multiple clinics in Vellore, Dr. Sanjai brings
                  unparalleled expertise with over{" "}
                  <strong className="text-foreground">3,000 successful Root Canal Treatments</strong>.
                  Patient comfort and clinical excellence are the heart of Sai Kamatchi Dental Clinic.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4">
                {[
                  { title: "Root Canal Specialist", sub: "Consultant Endodontist" },
                  { title: "3000+ Cases", sub: "Proven Track Record" },
                  { title: "5-Star Rated", sub: "Google Reviews" },
                  { title: "Multiple Clinics", sub: "Across Vellore" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-semibold text-foreground text-sm">{item.title}</h5>
                      <p className="text-xs text-muted-foreground">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Link href="/about">
                  <Button
                    className="rounded-full px-8 bg-primary hover:bg-primary/90"
                    data-testid="button-learn-more-about"
                  >
                    Learn More About Us <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Services Overview ────────────────────────────────────── */}
      <section id="services" className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-secondary font-bold tracking-wider uppercase text-sm mb-2">
              Our Expertise
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Comprehensive Dental Services
            </h2>
            <p className="text-muted-foreground">
              From routine checkups to complex root canals and implants, we provide complete
              oral care under one roof.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((svc, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                data-testid={`card-service-home-${i}`}
              >
                <Card className="h-full border-none shadow-sm hover:shadow-xl transition-shadow bg-white group cursor-pointer">
                  <CardContent className="p-6">
                    <motion.div
                      className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-5 text-primary group-hover:bg-primary group-hover:text-white transition-colors"
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.4 }}
                    >
                      <svc.icon className="w-6 h-6" />
                    </motion.div>
                    <h3 className="font-serif font-bold text-base mb-1 text-foreground group-hover:text-primary transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{svc.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mt-12"
          >
            <Link href="/services">
              <Button
                size="lg"
                className="rounded-full px-10 bg-primary hover:bg-primary/90"
                data-testid="button-view-all-services"
              >
                View All Services <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────── */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="lg:w-1/2 space-y-8"
            >
              <motion.div variants={fadeInUp}>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                  Why Patients Trust Sai Kamatchi
                </h2>
                <p className="text-primary-foreground/80 text-lg">
                  Advanced technology paired with compassionate care for an exceptional dental
                  experience.
                </p>
              </motion.div>

              <motion.div variants={stagger} className="space-y-4">
                {[
                  "Expert Consultant Endodontist on site",
                  "Over 3000 successful RCTs performed",
                  "Strict sterilization and hygiene protocols",
                  "State-of-the-art dental equipment",
                  "Comfortable, anxiety-free environment",
                  "5-Star Google rated clinic",
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    variants={fadeInUp}
                    className="flex items-center gap-3"
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <motion.div
                      className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, type: "spring", stiffness: 300 }}
                    >
                      <CheckCircle2 className="w-4 h-4 text-secondary-foreground" />
                    </motion.div>
                    <span className="font-medium">{item}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <img
                src={clinicDesk2}
                alt="Modern Clinic Interior"
                className="rounded-2xl shadow-2xl border-4 border-primary-foreground/20"
                data-testid="img-why-us"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Gallery Teaser ───────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-secondary font-bold tracking-wider uppercase text-sm mb-2">
              Our Clinic
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Take A Tour
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              { src: clinicLobby, label: "Welcoming Reception" },
              { src: clinicTreatment, label: "Advanced Treatment Room" },
              { src: clinicDesk, label: "Consultation Desk" },
            ].map((img, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] group shadow-md"
                data-testid={`img-gallery-teaser-${i}`}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="text-white font-serif font-bold text-lg">{img.label}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mt-10"
          >
            <Link href="/gallery">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-10 border-primary text-primary hover:bg-primary/5"
                data-testid="button-view-gallery"
              >
                View Full Gallery <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Our Clients ──────────────────────────────────────────── */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.p variants={fadeInUp} className="text-secondary font-bold tracking-widest uppercase text-sm mb-2">
              Happy Patients
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Our Clients
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground max-w-xl mx-auto">
              Real smiles, real results. We are proud to serve our patients and see them leave with confidence.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto"
          >
            {[
              { src: client1, alt: "Happy patient with Dr. Sanjai", label: "Invisalign Treatment" },
              { src: client2, alt: "Satisfied patients at Sai Kamatchi Dental Clinic", label: "Dental Treatment" },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-80 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  data-testid={`img-client-${i}`}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 text-white">
                    <div className="flex text-secondary">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-sm font-semibold">{item.label}</span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-3xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="text-center mb-14">
              <p className="text-secondary font-bold tracking-widest uppercase text-sm mb-2">
                Got Questions?
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Everything you need to know before your visit. Can't find your answer? Call us directly at{" "}
                <a href="tel:9500991191" className="text-primary font-semibold hover:underline">95009 91191</a>.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="space-y-3">
              {faqs.map((item, i) => (
                <motion.div key={i} variants={fadeInUp}>
                  <HomeFaqItem q={item.q} a={item.a} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────────── */}
      <section id="contact" className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-0 bg-white rounded-3xl shadow-xl overflow-hidden">
            {/* Form */}
            <div className="lg:w-1/2 p-8 md:p-12">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <p className="text-secondary font-bold tracking-wider uppercase text-sm mb-2">
                  Book Appointment
                </p>
                <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
                  Schedule Your Visit
                </h2>

                {formSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-serif font-bold text-xl text-foreground">Request Received!</h3>
                    <p className="text-muted-foreground">We will contact you shortly to confirm your appointment.</p>
                    <Button variant="outline" onClick={() => setFormSubmitted(false)} data-testid="button-new-appointment">
                      Book Another
                    </Button>
                  </div>
                ) : (
                  <form
                    className="space-y-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setFormSubmitted(true);
                    }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-foreground">Full Name</label>
                        <Input placeholder="Your Name" className="bg-card" data-testid="input-name" required />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-foreground">Phone Number</label>
                        <Input placeholder="Your Phone Number" className="bg-card" data-testid="input-phone" required />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-foreground">
                        Treatment Required (Optional)
                      </label>
                      <Input placeholder="e.g. Root Canal, Checkup" className="bg-card" data-testid="input-treatment" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-foreground">Preferred Date & Time</label>
                      <div className="grid grid-cols-2 gap-4">
                        <Input type="date" className="bg-card" data-testid="input-date" />
                        <Input type="time" className="bg-card" data-testid="input-time" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-foreground">Message</label>
                      <Textarea
                        placeholder="Any specific issues you are facing?"
                        className="bg-card min-h-[90px]"
                        data-testid="textarea-message"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-white rounded-lg py-6 text-base font-semibold"
                      data-testid="button-submit-appointment"
                    >
                      Request Appointment
                    </Button>
                  </form>
                )}
              </motion.div>
            </div>

            {/* Info & Map */}
            <div className="lg:w-1/2 bg-accent/30 p-8 md:p-12 flex flex-col">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                className="space-y-6 flex-grow"
              >
                <h3 className="text-2xl font-serif font-bold text-foreground">Contact Information</h3>

                <div className="space-y-5">
                  {[
                    {
                      Icon: MapPin,
                      title: "Clinic Address",
                      content: (
                        <>
                          No. 2, Malar Complex, Vellore – Chennai Rd,
                          <br />
                          near Chittoor Bus Stand, Dharapadvedu,
                          <br />
                          Katpadi, Vellore, Tamil Nadu 632007
                        </>
                      ),
                    },
                    {
                      Icon: Phone,
                      title: "Phone",
                      content: (
                        <a href="tel:9500991191" className="hover:text-primary">
                          95009 91191
                        </a>
                      ),
                    },
                    {
                      Icon: Clock,
                      title: "Working Hours",
                      content: (
                        <>
                          Monday – Saturday: 9:30 AM – 8:30 PM
                          <br />
                          Sunday: Closed
                        </>
                      ),
                    },
                  ].map(({ Icon, title, content }, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground">{title}</h5>
                        <p className="text-muted-foreground mt-1 text-sm leading-relaxed">{content}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="w-full h-56 rounded-xl overflow-hidden shadow-inner mt-2">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.026362540679!2d79.1352467!3d12.9701764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad47900b998a49%3A0x6b1ea8ea4f9c5222!2sSai%20Kamatchi%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Clinic Location"
                  />
                </div>
                <a
                  href="https://maps.app.goo.gl/pUz34aEoywFQKQPR9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:underline mt-3"
                  data-testid="link-google-maps"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                  View on Google Maps
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
