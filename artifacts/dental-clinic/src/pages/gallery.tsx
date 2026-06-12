import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import clinicDesk from "@assets/image_1781237164714.png";
import clinicLobby from "@assets/image_1781237170602.png";
import clinicTreatment from "@assets/image_1781237178533.png";
import clinicDesk2 from "@assets/image_1781237189027.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const photos = [
  {
    src: clinicLobby,
    title: "Reception & Lobby",
    desc: "Our welcoming reception area features a beautiful moss-green wall display and warm, spacious interiors.",
    size: "large",
  },
  {
    src: clinicTreatment,
    title: "Treatment Room",
    desc: "Fully equipped with a modern dental chair, rotary instruments, and a clean, well-lit environment.",
    size: "small",
  },
  {
    src: clinicDesk,
    title: "Consultation Desk",
    desc: "Dr. Sanjai's consultation space — designed for a comfortable and private patient conversation.",
    size: "small",
  },
  {
    src: clinicDesk2,
    title: "Doctor's Office",
    desc: "A well-organised consultation area where we review your dental health records and plan your treatment.",
    size: "large",
  },
];

export default function GalleryPage() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans">
      <Navbar />

      {/* Page Hero */}
      <section className="relative bg-primary text-primary-foreground py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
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
              Inside The Clinic
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-serif font-bold">
              Our Gallery
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
              Take a visual tour of Sai Kamatchi Dental Clinic and see the clean, modern, welcoming space we have built for you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {/* Large featured card (lobby) */}
            <motion.div
              variants={fadeInUp}
              className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-md group cursor-pointer aspect-[16/9]"
              onClick={() => setSelected(0)}
              data-testid="gallery-card-0"
            >
              <img
                src={photos[0].src}
                alt={photos[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <ZoomIn className="w-8 h-8 text-white mb-3" />
                <h3 className="text-white font-serif font-bold text-xl">{photos[0].title}</h3>
                <p className="text-white/80 text-sm mt-1">{photos[0].desc}</p>
              </div>
            </motion.div>

            {/* Treatment room */}
            <motion.div
              variants={fadeInUp}
              className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer aspect-[4/3]"
              onClick={() => setSelected(1)}
              data-testid="gallery-card-1"
            >
              <img
                src={photos[1].src}
                alt={photos[1].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <ZoomIn className="w-7 h-7 text-white mb-2" />
                <h3 className="text-white font-serif font-bold text-lg">{photos[1].title}</h3>
                <p className="text-white/80 text-sm mt-1">{photos[1].desc}</p>
              </div>
            </motion.div>

            {/* Consultation desk */}
            <motion.div
              variants={fadeInUp}
              className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer aspect-[4/3]"
              onClick={() => setSelected(2)}
              data-testid="gallery-card-2"
            >
              <img
                src={photos[2].src}
                alt={photos[2].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <ZoomIn className="w-7 h-7 text-white mb-2" />
                <h3 className="text-white font-serif font-bold text-lg">{photos[2].title}</h3>
                <p className="text-white/80 text-sm mt-1">{photos[2].desc}</p>
              </div>
            </motion.div>

            {/* Doctor's office (large) */}
            <motion.div
              variants={fadeInUp}
              className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-md group cursor-pointer aspect-[16/9]"
              onClick={() => setSelected(3)}
              data-testid="gallery-card-3"
            >
              <img
                src={photos[3].src}
                alt={photos[3].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <ZoomIn className="w-8 h-8 text-white mb-3" />
                <h3 className="text-white font-serif font-bold text-xl">{photos[3].title}</h3>
                <p className="text-white/80 text-sm mt-1">{photos[3].desc}</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center text-muted-foreground text-sm mt-8"
          >
            Click on any photo to view it full screen.
          </motion.p>
        </div>
      </section>

      {/* Clinic Highlights strip */}
      <section className="py-16 bg-accent/40">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          >
            {[
              { label: "Modern Treatment Chair", sub: "Advanced rotary dental unit" },
              { label: "Hygienic Environment", sub: "Hospital-grade sterilization" },
              { label: "Welcoming Lobby", sub: "Spacious, calm waiting area" },
              { label: "Private Consultation", sub: "Comfortable doctor's office" },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-white rounded-xl p-5 shadow-sm">
                <p className="font-serif font-bold text-foreground">{item.label}</p>
                <p className="text-sm text-muted-foreground mt-1">{item.sub}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
            data-testid="lightbox-overlay"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute -top-12 right-0 text-white hover:text-secondary transition-colors"
                onClick={() => setSelected(null)}
                data-testid="button-close-lightbox"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={photos[selected].src}
                alt={photos[selected].title}
                className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
              />
              <div className="mt-4 text-center text-white">
                <h3 className="font-serif font-bold text-xl">{photos[selected].title}</h3>
                <p className="text-white/70 text-sm mt-1">{photos[selected].desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
