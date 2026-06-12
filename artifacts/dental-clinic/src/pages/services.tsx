import { motion } from "framer-motion";
import { Activity, Shield, Star, Award, Stethoscope, Smile, Zap, ClipboardCheck } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const services = [
  {
    icon: Activity,
    title: "Root Canal Treatment",
    tagline: "Save Your Natural Tooth",
    desc: "Our specialist performs painless root canal therapy using advanced rotary endodontic systems. Infected pulp is carefully removed, the canal is cleaned, shaped, and sealed — preserving your natural tooth for years to come.",
    highlights: ["Painless with modern anaesthesia", "Completed in 1–2 visits", "3000+ successful cases", "Rotary endodontic system"],
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    accent: "bg-primary",
  },
  {
    icon: Shield,
    title: "Dental Implants",
    tagline: "Permanent Tooth Replacement",
    desc: "Dental implants are the gold standard for replacing missing teeth. A titanium post is surgically placed into the jawbone and topped with a natural-looking crown, giving you a permanent, strong, and beautiful replacement.",
    highlights: ["Looks and feels natural", "Preserves jaw bone density", "Long-lasting solution", "Custom-matched crown"],
    color: "bg-blue-50 text-blue-700 border-blue-200",
    accent: "bg-blue-600",
  },
  {
    icon: Star,
    title: "Teeth Whitening",
    tagline: "A Brighter, Confident Smile",
    desc: "Professional in-clinic whitening removes years of staining from coffee, tea, and food — delivering results far superior to over-the-counter products. Walk out with a noticeably brighter smile in just one visit.",
    highlights: ["Safe for enamel", "Immediate visible results", "Long-lasting brightness", "Professional-grade formula"],
    color: "bg-yellow-50 text-yellow-700 border-yellow-200",
    accent: "bg-secondary",
  },
  {
    icon: Award,
    title: "Dental Crown & Bridge",
    tagline: "Restore & Protect Damaged Teeth",
    desc: "Crowns protect cracked or weakened teeth, while bridges fill gaps left by missing teeth using adjacent teeth as anchors. Both are custom-fabricated for a perfect fit and natural appearance.",
    highlights: ["Ceramic, zirconia options", "Custom colour-matched", "Restores full function", "Durable & long-lasting"],
    color: "bg-purple-50 text-purple-700 border-purple-200",
    accent: "bg-purple-600",
  },
  {
    icon: Stethoscope,
    title: "Tooth Extraction",
    tagline: "Safe & Comfortable Removal",
    desc: "When a tooth cannot be saved, safe extraction is the next step. We perform both simple and surgical extractions — including wisdom teeth removal — with care and precision to minimise discomfort and healing time.",
    highlights: ["Simple & surgical options", "Wisdom tooth removal", "Post-op care guidance", "Minimal recovery time"],
    color: "bg-red-50 text-red-700 border-red-200",
    accent: "bg-red-600",
  },
  {
    icon: Smile,
    title: "Orthodontic Treatment",
    tagline: "Straighten Your Smile",
    desc: "Crooked or misaligned teeth affect both aesthetics and oral health. We offer traditional metal braces and ceramic braces to progressively move teeth into their ideal positions for a perfectly aligned smile.",
    highlights: ["Metal & ceramic braces", "For all ages", "Regular progress tracking", "Improved oral health"],
    color: "bg-pink-50 text-pink-700 border-pink-200",
    accent: "bg-pink-600",
  },
  {
    icon: Zap,
    title: "Scaling & Polishing",
    tagline: "Deep Clean for Healthy Gums",
    desc: "Professional scaling removes hardened plaque (tartar) that a regular toothbrush cannot. Polishing removes surface stains and leaves teeth feeling smooth and clean. Recommended every 6 months for optimal gum health.",
    highlights: ["Removes tartar build-up", "Prevents gum disease", "Brightens teeth surface", "Recommended twice yearly"],
    color: "bg-teal-50 text-teal-700 border-teal-200",
    accent: "bg-teal-600",
  },
  {
    icon: ClipboardCheck,
    title: "Complete Dental Checkup",
    tagline: "Prevention is Better Than Cure",
    desc: "A thorough examination of your teeth, gums, and jaw. Early detection of cavities, gum disease, or other issues means simpler, less costly treatments. We recommend a checkup every 6 months to stay ahead of problems.",
    highlights: ["Full oral examination", "X-ray assessment if needed", "Personalised care plan", "Preventive advice"],
    color: "bg-orange-50 text-orange-700 border-orange-200",
    accent: "bg-orange-600",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col font-sans">
      <Navbar />

      {/* Page Hero */}
      <section className="relative bg-primary text-primary-foreground py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="space-y-4"
          >
            <motion.p variants={fadeInUp} className="text-secondary font-bold tracking-widest uppercase text-sm">
              What We Offer
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-serif font-bold">
              Our Services
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
              Comprehensive dental care under one roof — from preventive checkups to specialist root canal treatments and implants.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {services.map((svc, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden border border-border group"
                data-testid={`card-service-${i}`}
              >
                <div className={`${svc.accent} h-1.5 w-full`} />
                <div className="p-8">
                  <div className="flex items-start gap-5 mb-5">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${svc.color}`}>
                      <svc.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-xl text-foreground">{svc.title}</h3>
                      <p className="text-sm font-semibold text-muted-foreground mt-0.5">{svc.tagline}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6 text-sm">{svc.desc}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {svc.highlights.map((h, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="space-y-6 max-w-2xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-serif font-bold">
              Ready to Book Your Appointment?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-primary-foreground/80 text-lg">
              Call us or visit the clinic — walk-ins welcome. Dr. Sanjai looks forward to helping you achieve a healthy, beautiful smile.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-4">
              <a href="tel:9500991191">
                <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-8 font-bold" data-testid="button-call-cta">
                  Call 95009 91191
                </Button>
              </a>
              <Link href="/about">
                <Button size="lg" variant="outline" className="rounded-full px-8 border-white text-white hover:bg-white/10" data-testid="button-about-cta">
                  Meet Dr. Sanjai
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
