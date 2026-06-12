import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity, Shield, Star, Award, Stethoscope, Smile, Zap, ClipboardCheck,
  X, CheckCircle2, ChevronDown, ChevronUp, ArrowRight,
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import clinicLobby from "@assets/image_1781237170602.png";
import clinicTreatment from "@assets/image_1781237178533.png";
import clinicDesk from "@assets/image_1781237164714.png";
import clinicDesk2 from "@assets/image_1781237189027.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

interface ServiceData {
  icon: React.ElementType;
  title: string;
  tagline: string;
  shortDesc: string;
  fullDesc: string[];
  benefits: string[];
  image: string;
  imageAlt: string;
  accentClass: string;
  accentBg: string;
  faq: { q: string; a: string }[];
}

const services: ServiceData[] = [
  {
    icon: Activity,
    title: "Root Canal Treatment",
    tagline: "Save Your Natural Tooth",
    shortDesc: "Painless RCT by our specialist — 3000+ successful cases using advanced rotary systems.",
    fullDesc: [
      "Root Canal Treatment (RCT) is a procedure to save a tooth that has been severely damaged by decay, disease, or injury. When the inner pulp of a tooth becomes infected, it must be removed to prevent the infection from spreading.",
      "At Sai Kamatchi Dental Clinic, Dr. Sanjai performs all root canals using advanced rotary endodontic systems, which are faster, safer, and far more comfortable than traditional techniques. With over 3000 successful cases, you are in exceptionally experienced hands.",
      "Most treatments are completed in just one or two visits, and with modern local anaesthesia, the procedure is virtually painless. Post-treatment, the tooth is sealed with a crown to restore its full strength and function.",
    ],
    benefits: [
      "Saves your natural tooth — avoids extraction",
      "Completely painless with modern anaesthesia",
      "Completed in 1–2 visits",
      "Advanced rotary endodontic technology",
      "Prevents spread of infection",
      "Restores full biting function",
    ],
    image: clinicTreatment,
    imageAlt: "Root Canal Treatment Room",
    accentClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    accentBg: "bg-primary",
    faq: [
      {
        q: "Is root canal treatment painful?",
        a: "No. With modern local anaesthesia, root canal treatment is no more painful than getting a regular filling. Most patients are surprised by how comfortable the procedure actually is. Dr. Sanjai uses the latest rotary techniques to make it as quick and painless as possible.",
      },
      {
        q: "How many visits does a root canal take?",
        a: "Most cases at our clinic are completed in 1 to 2 visits, depending on the severity of the infection. Single-visit root canals are possible for straightforward cases, while complex or infected teeth may require a second appointment.",
      },
      {
        q: "Will I need a crown after root canal treatment?",
        a: "Yes, in most cases a dental crown is recommended after RCT. The tooth becomes more brittle after the pulp is removed, so a crown protects it from cracking under biting pressure and restores its full appearance and function.",
      },
    ],
  },
  {
    icon: Shield,
    title: "Dental Implants",
    tagline: "Permanent Tooth Replacement",
    shortDesc: "Permanent, natural-looking replacements for missing teeth using titanium implants.",
    fullDesc: [
      "Dental implants are the gold standard for replacing one or more missing teeth. A small titanium post is surgically placed into the jawbone, where it fuses with the bone over time — acting as an artificial tooth root.",
      "Once the implant integrates, a custom-made porcelain crown is attached on top, giving you a tooth that looks, feels, and functions exactly like a natural tooth. Unlike dentures, implants are fixed in place — you never remove them.",
      "Implants also preserve the jaw bone, which naturally deteriorates when a tooth is missing. This prevents the sunken facial appearance that often accompanies long-term tooth loss.",
    ],
    benefits: [
      "Looks and feels completely natural",
      "Permanently fixed — no removal needed",
      "Preserves jaw bone and facial structure",
      "Lasts a lifetime with proper care",
      "No impact on adjacent teeth",
      "Restores full chewing ability",
    ],
    image: clinicLobby,
    imageAlt: "Clinic Reception — Dental Implant Consultation",
    accentClass: "bg-blue-50 text-blue-700 border-blue-200",
    accentBg: "bg-blue-600",
    faq: [
      {
        q: "Are dental implants painful?",
        a: "The implant procedure is performed under local anaesthesia, so you won't feel pain during surgery. There may be mild soreness and swelling for a few days after, which is easily managed with prescribed pain relief. Most patients find it far more comfortable than they expected.",
      },
      {
        q: "How long do dental implants last?",
        a: "With proper oral hygiene and regular dental checkups, dental implants can last a lifetime. The titanium post itself is permanent; the crown on top may need replacement after 10–15 years depending on wear.",
      },
      {
        q: "Am I a candidate for dental implants?",
        a: "Most adults with good general health and sufficient jawbone density are candidates for implants. Conditions like uncontrolled diabetes or heavy smoking can affect healing. Dr. Sanjai will assess your suitability with a thorough examination and X-rays.",
      },
    ],
  },
  {
    icon: Star,
    title: "Teeth Whitening",
    tagline: "A Brighter, Confident Smile",
    shortDesc: "Professional in-clinic whitening delivers dramatically brighter results in a single visit.",
    fullDesc: [
      "Professional teeth whitening is one of the quickest and most effective ways to transform your smile. Years of staining from coffee, tea, wine, and food can be removed in a single session at our clinic.",
      "Unlike over-the-counter whitening strips and toothpastes, our professional-grade whitening agents penetrate the enamel to break down deep stains — delivering results that are far more dramatic and longer-lasting.",
      "The procedure is completely safe for your enamel when performed by a dental professional. We customise the whitening shade to match your desired outcome, ensuring natural-looking results.",
    ],
    benefits: [
      "Immediate, visible results in one visit",
      "Professional-grade formula — far stronger than store products",
      "Safe for enamel — dentist supervised",
      "Custom-matched to your desired shade",
      "Long-lasting brightness with proper care",
      "Boosts confidence and appearance instantly",
    ],
    image: clinicDesk,
    imageAlt: "Consultation for Teeth Whitening",
    accentClass: "bg-yellow-50 text-yellow-700 border-yellow-200",
    accentBg: "bg-secondary",
    faq: [
      {
        q: "How long does teeth whitening last?",
        a: "Professional whitening results typically last 1 to 3 years, depending on your diet and oral hygiene habits. Avoiding staining foods and drinks (tea, coffee, red wine) and maintaining regular cleanings will significantly extend the results.",
      },
      {
        q: "Is teeth whitening safe?",
        a: "Yes, when performed by a qualified dental professional it is completely safe. We protect your gums and surrounding tissues during the procedure and use carefully calibrated concentrations of whitening agent to prevent sensitivity.",
      },
      {
        q: "Will whitening work on crowns or veneers?",
        a: "No — whitening agents only work on natural tooth enamel. If you have crowns, veneers, or bonding in your smile zone, whitening will create a mismatch. Dr. Sanjai will assess your situation and recommend the best approach during consultation.",
      },
    ],
  },
  {
    icon: Award,
    title: "Dental Crown & Bridge",
    tagline: "Restore & Protect Damaged Teeth",
    shortDesc: "Custom crowns protect weakened teeth; bridges fill gaps left by missing teeth beautifully.",
    fullDesc: [
      "Dental crowns are tooth-shaped caps placed over a damaged or weakened tooth to restore its shape, strength, and appearance. They are commonly used after root canal treatment, for cracked teeth, or for teeth with large fillings.",
      "A dental bridge is used to replace one or more missing teeth by anchoring an artificial tooth to the adjacent natural teeth using crowns. The result is a fixed, natural-looking replacement that fills the gap seamlessly.",
      "We use high-quality ceramic and zirconia materials that are custom colour-matched to blend perfectly with your natural teeth — giving you results that are both strong and virtually invisible.",
    ],
    benefits: [
      "Restores full tooth strength and function",
      "Custom colour-matched for a natural look",
      "Ceramic and zirconia options available",
      "Protects teeth from further cracking",
      "Bridges fill gaps without implant surgery",
      "Durable — lasts 10–15+ years",
    ],
    image: clinicTreatment,
    imageAlt: "Crown and Bridge Treatment Room",
    accentClass: "bg-purple-50 text-purple-700 border-purple-200",
    accentBg: "bg-purple-600",
    faq: [
      {
        q: "How many visits does a crown take?",
        a: "A dental crown typically requires two visits. In the first, the tooth is prepared and a temporary crown is placed while your permanent crown is custom-fabricated. In the second visit (usually 1–2 weeks later), the permanent crown is fitted and cemented.",
      },
      {
        q: "Is getting a crown painful?",
        a: "The procedure is performed under local anaesthesia, so you won't feel pain. You may experience some sensitivity around the prepared tooth for a few days, but this settles quickly. The final crown should feel completely natural.",
      },
      {
        q: "What is the difference between a crown and a bridge?",
        a: "A crown covers a single existing tooth to protect or restore it. A bridge replaces a missing tooth by placing crowns on the teeth either side of the gap, with an artificial tooth (pontic) suspended between them to fill the space.",
      },
    ],
  },
  {
    icon: Stethoscope,
    title: "Tooth Extraction",
    tagline: "Safe & Comfortable Removal",
    shortDesc: "Simple and surgical extractions performed with precision and minimal discomfort.",
    fullDesc: [
      "While we always aim to save teeth, there are situations where extraction is the safest option — severely decayed teeth beyond repair, impacted wisdom teeth, overcrowded teeth before orthodontic treatment, or teeth with advanced gum disease.",
      "Dr. Sanjai performs both simple extractions (for visible teeth) and surgical extractions (for impacted or broken teeth below the gum line). Every extraction is carried out under local anaesthesia for a completely comfortable experience.",
      "We provide thorough post-operative care instructions to ensure fast healing and minimise complications. If replacement is required after extraction, we offer implants and bridges as excellent long-term solutions.",
    ],
    benefits: [
      "Performed under local anaesthesia — pain-free",
      "Both simple and surgical extractions available",
      "Wisdom tooth removal expertise",
      "Careful technique minimises healing time",
      "Post-op care guidance provided",
      "Replacement options available (implants, bridges)",
    ],
    image: clinicDesk,
    imageAlt: "Consultation for Extraction",
    accentClass: "bg-red-50 text-red-700 border-red-200",
    accentBg: "bg-red-600",
    faq: [
      {
        q: "Is tooth extraction painful?",
        a: "With local anaesthesia, you will not feel pain during the extraction — only some pressure. After the anaesthesia wears off, there may be mild soreness for 1–3 days, which is easily managed with over-the-counter pain medication.",
      },
      {
        q: "How long does it take to heal after extraction?",
        a: "The socket typically heals within 1–2 weeks. Initial clotting occurs within 24 hours, and gum tissue closes over the site in about 2 weeks. Complete bone healing takes a few months, but you can resume normal activities within 1–2 days.",
      },
      {
        q: "What should I do after a tooth extraction?",
        a: "Bite on the gauze provided for 30–45 minutes, avoid spitting or using straws for 24 hours (to protect the clot), eat soft foods, and avoid smoking. Take any prescribed medication as directed. We will give you full written aftercare instructions.",
      },
    ],
  },
  {
    icon: Smile,
    title: "Orthodontic Treatment",
    tagline: "Straighten Your Smile",
    shortDesc: "Metal and ceramic braces to progressively align teeth for a healthier, straighter smile.",
    fullDesc: [
      "Orthodontic treatment corrects misaligned, crowded, or spaced teeth using braces that apply gentle, continuous pressure to guide teeth into their ideal positions over time. Beyond aesthetics, straighter teeth are also easier to clean and less prone to decay and gum disease.",
      "We offer traditional metal braces (the most affordable and effective option) and tooth-coloured ceramic braces (more discreet) for patients who prefer less visible treatment. Both systems are highly effective for children, teenagers, and adults.",
      "Treatment duration varies from 12 to 24 months depending on the complexity of the case. Regular monthly appointments allow Dr. Sanjai to monitor progress and make adjustments.",
    ],
    benefits: [
      "Corrects crowding, spacing, and bite issues",
      "Metal and ceramic (clear) brace options",
      "Suitable for children, teens, and adults",
      "Improves oral hygiene long-term",
      "Regular monitoring and adjustments",
      "Creates a lasting, confident smile",
    ],
    image: clinicDesk2,
    imageAlt: "Orthodontic Consultation",
    accentClass: "bg-pink-50 text-pink-700 border-pink-200",
    accentBg: "bg-pink-600",
    faq: [
      {
        q: "How long does orthodontic treatment take?",
        a: "Most cases take between 12 and 24 months, though simple cases can finish in as little as 6 months and complex ones may take up to 30 months. The duration depends on how much movement is required and how consistently you attend your adjustment appointments.",
      },
      {
        q: "Do braces hurt?",
        a: "You may experience some soreness for a few days after each adjustment as your teeth respond to the new pressure. This is normal and temporary. Over-the-counter pain relief and soft foods help during this period.",
      },
      {
        q: "At what age should orthodontic treatment start?",
        a: "Ideally, the first orthodontic assessment should happen around age 7–8, though treatment usually begins at 11–13 when most permanent teeth have erupted. Adults can also benefit greatly from braces — it is never too late to straighten your smile.",
      },
    ],
  },
  {
    icon: Zap,
    title: "Scaling & Polishing",
    tagline: "Deep Clean for Healthy Gums",
    shortDesc: "Professional cleaning removes tartar build-up and surface stains to protect gum health.",
    fullDesc: [
      "Scaling and polishing is a professional dental cleaning procedure that goes far beyond what a regular toothbrush and floss can achieve. Over time, plaque hardens into tartar (calculus) which can only be removed with professional instruments.",
      "During scaling, special ultrasonic and hand instruments are used to carefully remove tartar from above and below the gum line. Polishing then smooths the tooth surfaces, removes staining, and makes it harder for plaque to re-attach.",
      "This procedure is the single most effective preventive measure against gum disease (periodontitis), which is the leading cause of tooth loss in adults. We recommend a professional cleaning every 6 months for optimal gum health.",
    ],
    benefits: [
      "Removes hardened tartar that brushing cannot",
      "Prevents gum disease (periodontitis)",
      "Reduces bad breath significantly",
      "Brightens teeth by removing surface stains",
      "Detects early signs of decay and gum issues",
      "Recommended every 6 months",
    ],
    image: clinicTreatment,
    imageAlt: "Scaling and Polishing Treatment",
    accentClass: "bg-teal-50 text-teal-700 border-teal-200",
    accentBg: "bg-teal-600",
    faq: [
      {
        q: "Is scaling and polishing painful?",
        a: "Scaling is generally not painful, though you may feel some sensitivity if your gums are inflamed or if there is heavy tartar build-up near the gum line. We use ultrasonic scalers which are gentle and efficient. Local anaesthesia is available for particularly sensitive patients.",
      },
      {
        q: "How often should I get scaling done?",
        a: "We recommend professional scaling and polishing every 6 months for most patients. If you have a history of gum disease, smoke, or have diabetes, more frequent cleanings (every 3–4 months) may be recommended.",
      },
      {
        q: "Will scaling damage my enamel or make teeth sensitive?",
        a: "No — professional scaling performed by a trained dentist does not damage enamel. Some patients experience temporary sensitivity for a day or two after, particularly if gum disease was present. This settles quickly and is a sign of healthy healing.",
      },
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Complete Dental Checkup",
    tagline: "Prevention is Better Than Cure",
    shortDesc: "Thorough examination to catch issues early and build a personalised care plan.",
    fullDesc: [
      "A complete dental checkup is the foundation of good oral health. Regular examinations allow us to detect problems in their earliest stages — when they are easiest and least expensive to treat.",
      "During a checkup, Dr. Sanjai examines your teeth for cavities, evaluates your gum health, checks for signs of oral cancer, reviews your bite, and assesses any existing restorations. X-rays are taken when needed to reveal issues invisible to the naked eye.",
      "You will receive a personalised oral hygiene plan, professional advice tailored to your specific needs, and a treatment roadmap if any issues are found. Prevention is always better and more affordable than cure.",
    ],
    benefits: [
      "Early detection of cavities and gum disease",
      "Oral cancer screening included",
      "X-ray assessment when needed",
      "Personalised oral hygiene guidance",
      "Saves money by preventing bigger problems",
      "Builds a long-term health partnership",
    ],
    image: clinicLobby,
    imageAlt: "Complete Dental Checkup — Reception and Waiting",
    accentClass: "bg-orange-50 text-orange-700 border-orange-200",
    accentBg: "bg-orange-600",
    faq: [
      {
        q: "How often should I have a dental checkup?",
        a: "We recommend a checkup every 6 months for most patients. If you have a higher risk of dental problems (due to smoking, diabetes, or a history of decay or gum disease), more frequent visits may be recommended.",
      },
      {
        q: "What happens during a dental checkup?",
        a: "Dr. Sanjai will examine all your teeth for signs of decay, check your gum health, screen for oral cancer, review your bite and jaw joint, and assess any existing fillings or restorations. You will also receive an X-ray if required and a professional cleaning.",
      },
      {
        q: "I have no pain — do I still need a checkup?",
        a: "Absolutely. Many dental problems — including cavities, gum disease, and even early-stage oral cancer — cause no pain in their early stages. By the time you feel pain, the problem is usually more advanced. Regular checkups catch these issues early when treatment is simpler.",
      },
    ],
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        className="w-full flex justify-between items-center px-5 py-4 text-left font-semibold text-foreground hover:bg-accent/30 transition-colors text-sm"
        onClick={() => setOpen(!open)}
        data-testid={`faq-toggle-${q.slice(0, 20).replace(/\s/g, "-")}`}
      >
        <span>{q}</span>
        {open ? <ChevronUp className="w-4 h-4 text-primary shrink-0 ml-3" /> : <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 ml-3" />}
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
            <p className="px-5 pb-4 text-muted-foreground text-sm leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ServicesPage() {
  const [selected, setSelected] = useState<ServiceData | null>(null);

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans">
      <Navbar />

      {/* Page Hero */}
      <section className="relative bg-primary text-primary-foreground py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "28px 28px" }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-4">
            <motion.p variants={fadeInUp} className="text-secondary font-bold tracking-widest uppercase text-sm">What We Offer</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-serif font-bold">Our Services</motion.h1>
            <motion.p variants={fadeInUp} className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
              Click on any service below to learn more about the procedure, benefits, and frequently asked questions.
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
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-border group cursor-pointer"
                onClick={() => setSelected(svc)}
                data-testid={`card-service-${i}`}
              >
                <div className={`${svc.accentBg} h-1.5 w-full`} />
                <div className="p-8">
                  <div className="flex items-start gap-5 mb-5">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${svc.accentClass}`}>
                      <svc.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-xl text-foreground group-hover:text-primary transition-colors">{svc.title}</h3>
                      <p className="text-sm font-semibold text-muted-foreground mt-0.5">{svc.tagline}</p>
                    </div>
                    <div className="ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-sm">{svc.shortDesc}</p>
                  <p className="text-primary text-xs font-semibold mt-4 flex items-center gap-1">
                    Click to learn more <ArrowRight className="w-3 h-3" />
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-6 max-w-2xl mx-auto">
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-serif font-bold">Ready to Book Your Appointment?</motion.h2>
            <motion.p variants={fadeInUp} className="text-primary-foreground/80 text-lg">
              Call us or visit the clinic — walk-ins welcome.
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

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelected(null)}
          >
            <motion.div
              key="modal-panel"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-white rounded-3xl w-full max-w-3xl my-4 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              data-testid="service-modal"
            >
              {/* Modal image header */}
              <div className="relative h-56 md:h-72 overflow-hidden">
                <img src={selected.image} alt={selected.imageAlt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors flex items-center justify-center"
                  data-testid="button-close-modal"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6">
                  <p className="text-secondary text-xs font-bold tracking-widest uppercase mb-1">{selected.tagline}</p>
                  <h2 className="text-white font-serif font-bold text-2xl md:text-3xl">{selected.title}</h2>
                </div>
              </div>

              {/* Modal body */}
              <div className="p-6 md:p-8 space-y-8 overflow-y-auto max-h-[60vh]">
                {/* Description */}
                <div className="space-y-3">
                  <h3 className="font-serif font-bold text-lg text-foreground">About This Treatment</h3>
                  {selected.fullDesc.map((para, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed text-sm">{para}</p>
                  ))}
                </div>

                {/* Benefits */}
                <div>
                  <h3 className="font-serif font-bold text-lg text-foreground mb-4">Key Benefits</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selected.benefits.map((b, i) => (
                      <div key={i} className="flex items-start gap-3 bg-accent/40 rounded-xl p-3">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground font-medium">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQ */}
                <div>
                  <h3 className="font-serif font-bold text-lg text-foreground mb-4">Frequently Asked Questions</h3>
                  <div className="space-y-3">
                    {selected.faq.map((item, i) => (
                      <FaqItem key={i} q={item.q} a={item.a} />
                    ))}
                  </div>
                </div>

                {/* CTA inside modal */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a href="tel:9500991191" className="flex-1">
                    <Button className="w-full bg-primary hover:bg-primary/90 rounded-xl py-5 font-bold" data-testid="button-modal-call">
                      Call to Book: 95009 91191
                    </Button>
                  </a>
                  <Button
                    variant="outline"
                    className="flex-1 border-primary text-primary hover:bg-primary/5 rounded-xl py-5"
                    onClick={() => setSelected(null)}
                    data-testid="button-modal-back"
                  >
                    Back to Services
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
