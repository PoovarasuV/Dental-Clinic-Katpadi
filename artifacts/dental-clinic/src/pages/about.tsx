import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, Star, Stethoscope, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import clinicDesk from "@assets/image_1781237164714.png";
import clinicLobby from "@assets/image_1781237170602.png";
import clinicTreatment from "@assets/image_1781237178533.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const stats = [
  { icon: Users, value: "3000+", label: "Successful Root Canal Treatments" },
  { icon: Star, value: "5.0", label: "Google Rating" },
  { icon: Award, value: "Multiple", label: "Clinics in Vellore" },
  { icon: Stethoscope, value: "Expert", label: "Consultant Endodontist" },
];

const values = [
  {
    title: "Patient-First Care",
    desc: "Every treatment decision is made with the patient's comfort and long-term oral health as the primary goal.",
  },
  {
    title: "Clinical Excellence",
    desc: "We invest in continuous education and the latest dental technology to ensure the highest standard of care.",
  },
  {
    title: "Painless Procedures",
    desc: "Advanced techniques and modern anaesthesia ensure our procedures are as comfortable as possible.",
  },
  {
    title: "Strict Hygiene",
    desc: "Hospital-grade sterilization protocols are followed rigorously to protect every patient's safety.",
  },
];

export default function AboutPage() {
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
              Who We Are
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-serif font-bold">
              About Us
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
              A trusted dental clinic in Vellore committed to excellence, compassion, and your healthiest smile.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-secondary py-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={fadeInUp}
                className="flex flex-col items-center text-center"
                data-testid={`stat-${s.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                <s.icon className="w-7 h-7 text-secondary-foreground/70 mb-2" />
                <p className="text-3xl font-serif font-bold text-secondary-foreground">{s.value}</p>
                <p className="text-secondary-foreground/80 text-sm font-medium mt-1">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Doctor Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="lg:w-5/12 relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl z-10">
                <img
                  src={clinicDesk}
                  alt="Dr. Sanjai Consultation Desk"
                  className="w-full h-auto object-cover"
                  data-testid="img-doctor-desk"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-56 h-56 bg-accent rounded-full -z-10" />
              <div className="absolute -top-6 -left-6 w-28 h-28 bg-secondary/20 rounded-full -z-10" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="lg:w-7/12 space-y-6"
            >
              <motion.div variants={fadeInUp}>
                <p className="text-secondary font-bold tracking-widest uppercase text-sm mb-2">
                  Meet The Founder
                </p>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                  Dr. Sanjai{" "}
                  <span className="text-xl font-sans font-normal text-muted-foreground">
                    BDS, FDS
                  </span>
                </h2>
                <p className="text-primary font-semibold mt-1">Root Canal Specialist · Consultant Endodontist</p>
              </motion.div>

              <motion.div variants={fadeInUp} className="text-muted-foreground space-y-4 leading-relaxed">
                <p>
                  Dr. Sanjai is a highly trained Consultant Endodontist who serves multiple clinics across Vellore. With a Bachelor of Dental Surgery (BDS) and a Fellowship in Dental Surgery (FDS) specialising in root canal therapy, he brings a rare depth of clinical experience to every patient.
                </p>
                <p>
                  Having performed over <strong className="text-foreground">3,000 successful Root Canal Treatments</strong>, Dr. Sanjai has built a reputation as one of the most trusted endodontists in the region. His meticulous technique, combined with the latest rotary endodontic equipment, ensures procedures that are faster, safer, and virtually painless.
                </p>
                <p>
                  At Sai Kamatchi Dental Clinic, Dr. Sanjai's mission is simple — to preserve your natural teeth and restore your smile with expertise, care, and compassion.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  { label: "Qualification", value: "BDS, FDS" },
                  { label: "Specialisation", value: "Endodontist (Root Canal)" },
                  { label: "Experience", value: "3000+ RCTs Performed" },
                  { label: "Practice", value: "Multiple Clinics, Vellore" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-accent/50 rounded-xl p-4"
                    data-testid={`info-${item.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    <p className="font-semibold text-foreground">{item.value}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-secondary font-bold tracking-widest uppercase text-sm mb-2">What We Stand For</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Our Core Values</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((v, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-border"
                data-testid={`card-value-${i}`}
              >
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-serif font-bold text-lg text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Clinic Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="lg:w-1/2 space-y-6"
            >
              <motion.div variants={fadeInUp}>
                <p className="text-secondary font-bold tracking-widest uppercase text-sm mb-2">Our Story</p>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                  A Clinic Built on Trust
                </h2>
              </motion.div>
              <motion.div variants={fadeInUp} className="text-muted-foreground space-y-4 leading-relaxed">
                <p>
                  Sai Kamatchi Dental Clinic was founded with a single vision — to make specialist-level dental care accessible to the people of Vellore. Too many patients were travelling far for quality root canal treatment or dental implants. Dr. Sanjai set out to change that.
                </p>
                <p>
                  Situated at No. 2, Malar Complex on the Vellore–Chennai Road near the Chittoor Bus Stand, the clinic was designed from the ground up to feel warm, clean, and modern. Every detail — from the green reception desk to the state-of-the-art treatment chair — was chosen with the patient's comfort in mind.
                </p>
                <p>
                  Today, the clinic is rated <strong className="text-foreground">5 stars on Google</strong> and continues to serve the community with the same dedication that started it all.
                </p>
              </motion.div>
              <motion.div variants={fadeInUp} className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">
                  Google Rated 5 / 5 — Katpadi, Vellore
                </span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 grid grid-cols-2 gap-4"
            >
              <div className="rounded-2xl overflow-hidden shadow-md aspect-square">
                <img src={clinicLobby} alt="Clinic Reception" className="w-full h-full object-cover" data-testid="img-lobby" />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md aspect-square mt-8">
                <img src={clinicTreatment} alt="Treatment Room" className="w-full h-full object-cover" data-testid="img-treatment" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
