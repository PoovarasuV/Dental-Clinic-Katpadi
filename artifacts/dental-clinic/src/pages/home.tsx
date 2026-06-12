import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle2, 
  ArrowRight,
  Menu,
  X,
  Shield,
  Activity,
  Award,
  Stethoscope
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Images
import logoPath from "@assets/image_1781237024516.png";
import clinicDesk from "@assets/image_1781237164714.png";
import clinicLobby from "@assets/image_1781237170602.png";
import clinicTreatment from "@assets/image_1781237178533.png";
import clinicDesk2 from "@assets/image_1781237189027.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; 
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-secondary" /> Mon - Sat: 9:30 AM - 8:30 PM
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-secondary" /> Dharapadvedu, Katpadi, Vellore
            </span>
          </div>
          <div className="flex items-center gap-2 font-semibold">
            <Phone className="w-4 h-4 text-secondary" /> Call us: 95009 91191
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur-sm py-4'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <img src={logoPath} alt="Sai Kamatchi Dental Clinic" className="h-12 w-auto object-contain" />
            <div className="hidden sm:block">
              <h1 className="font-serif font-bold text-primary text-xl leading-tight">Sai Kamatchi</h1>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Dental Clinic</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-foreground">
            <button onClick={() => scrollToSection('home')} className="hover:text-primary transition-colors">Home</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-primary transition-colors">About Us</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-primary transition-colors">Services</button>
            <button onClick={() => scrollToSection('gallery')} className="hover:text-primary transition-colors">Gallery</button>
            <Button 
              onClick={() => scrollToSection('contact')}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold rounded-full px-6"
            >
              Book Appointment
            </Button>
          </div>

          <button className="md:hidden text-primary" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t py-4 px-4 flex flex-col gap-4 md:hidden">
            <button onClick={() => scrollToSection('home')} className="text-left py-2 font-medium hover:text-primary">Home</button>
            <button onClick={() => scrollToSection('about')} className="text-left py-2 font-medium hover:text-primary">About Us</button>
            <button onClick={() => scrollToSection('services')} className="text-left py-2 font-medium hover:text-primary">Services</button>
            <button onClick={() => scrollToSection('gallery')} className="text-left py-2 font-medium hover:text-primary">Gallery</button>
            <Button onClick={() => scrollToSection('contact')} className="w-full bg-secondary text-secondary-foreground">Book Appointment</Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative bg-muted overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img src={clinicLobby} alt="Clinic Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10 flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 space-y-8">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-6">
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border text-sm font-medium">
                <div className="flex text-secondary">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-muted-foreground">5.0 Google Rating</span>
              </motion.div>
              
              <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight">
                Expert Dental Care <br />
                <span className="text-primary">You Can Trust.</span>
              </motion.h1>
              
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-lg">
                Vellore's premier Root Canal and Implant Centre led by Dr. Sanjai. Experience painless, modern dentistry in a warm and welcoming environment.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4">
                <Button size="lg" className="rounded-full px-8 text-base bg-primary hover:bg-primary/90" onClick={() => scrollToSection('contact')}>
                  Book Appointment <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 text-base border-primary text-primary hover:bg-primary/5" onClick={() => scrollToSection('services')}>
                  Our Services
                </Button>
              </motion.div>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
            >
              <img src={clinicTreatment} alt="Modern Dental Treatment Room" className="w-full h-auto object-cover aspect-[4/3]" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-xl p-4 shadow-lg flex items-center justify-between">
                <div>
                  <p className="font-bold font-serif text-primary">3000+</p>
                  <p className="text-xs font-medium text-muted-foreground">Successful RCTs</p>
                </div>
                <div className="w-px h-8 bg-border"></div>
                <div>
                  <p className="font-bold font-serif text-primary">Advanced</p>
                  <p className="text-xs font-medium text-muted-foreground">Equipment</p>
                </div>
                <div className="w-px h-8 bg-border"></div>
                <div>
                  <p className="font-bold font-serif text-primary">Painless</p>
                  <p className="text-xs font-medium text-muted-foreground">Procedures</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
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
                <img src={clinicDesk} alt="Dr. Sanjai Consultation Desk" className="w-full h-auto object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-accent rounded-full -z-10"></div>
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-secondary/20 rounded-full -z-10"></div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="md:w-1/2 space-y-6"
            >
              <motion.div variants={fadeInUp}>
                <h4 className="text-secondary font-bold tracking-wider uppercase text-sm mb-2">About The Doctor</h4>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Dr. Sanjai <span className="text-xl font-sans font-normal text-muted-foreground">BDS, FDS</span></h2>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="prose prose-lg text-muted-foreground">
                <p>
                  As a Consultant Endodontist across multiple clinics in Vellore, Dr. Sanjai brings unparalleled expertise to Sai Kamatchi Dental Clinic. With a track record of over <strong>3,000 successful Root Canal Treatments</strong>, patient comfort and clinical excellence are our top priorities.
                </p>
                <p>
                  We believe in preserving your natural smile whenever possible, utilizing the latest in dental technology to ensure treatments are efficient, effective, and completely painless.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h5 className="font-semibold text-foreground">Specialist Care</h5>
                    <p className="text-sm text-muted-foreground">Expert Endodontist</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h5 className="font-semibold text-foreground">Proven Results</h5>
                    <p className="text-sm text-muted-foreground">3000+ Happy Patients</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h4 className="text-secondary font-bold tracking-wider uppercase text-sm mb-2">Our Expertise</h4>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Comprehensive Dental Services</h2>
            <p className="text-muted-foreground">From routine checkups to complex root canals and implants, we provide complete oral care under one roof.</p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { title: "Root Canal Treatment", desc: "Painless procedure to save infected teeth, performed by our specialist.", icon: Activity },
              { title: "Dental Implants", desc: "Permanent, natural-looking replacements for missing teeth.", icon: Shield },
              { title: "Teeth Whitening", desc: "Professional whitening for a brighter, more confident smile.", icon: Star },
              { title: "Crown & Bridge", desc: "Durable restorations to protect damaged teeth and fill gaps.", icon: Award },
              { title: "Tooth Extraction", desc: "Safe and comfortable removal of problematic or wisdom teeth.", icon: Stethoscope },
              { title: "Orthodontics", desc: "Braces and aligners to perfectly straighten your teeth.", icon: Activity },
              { title: "Scaling & Polishing", desc: "Deep cleaning to remove plaque and maintain gum health.", icon: Shield },
              { title: "Complete Checkup", desc: "Thorough examination to prevent future dental issues.", icon: Star },
            ].map((service, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow bg-white group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif font-bold text-lg mb-2 text-foreground">{service.title}</h3>
                    <p className="text-sm text-muted-foreground">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="lg:w-1/2 space-y-8"
            >
              <motion.div variants={fadeInUp}>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Why Patients Trust Sai Kamatchi Dental Clinic</h2>
                <p className="text-primary-foreground/80 text-lg">We combine advanced technology with compassionate care to deliver an exceptional dental experience.</p>
              </motion.div>

              <motion.div variants={fadeInUp} className="space-y-4">
                {[
                  "Expert Consultant Endodontist on site",
                  "Over 3000 successful RCTs performed",
                  "Strict sterilization and hygiene protocols",
                  "State-of-the-art dental equipment",
                  "Comfortable, anxiety-free environment"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-secondary-foreground" />
                    </div>
                    <span className="font-medium">{item}</span>
                  </div>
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
              <img src={clinicDesk2} alt="Modern Clinic Interior" className="rounded-2xl shadow-2xl border-4 border-primary-foreground/20" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h4 className="text-secondary font-bold tracking-wider uppercase text-sm mb-2">Our Clinic</h4>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Take A Tour</h2>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <motion.div variants={fadeInUp} className="relative rounded-2xl overflow-hidden aspect-[4/3] group shadow-md">
              <img src={clinicLobby} alt="Reception" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white font-serif font-bold text-lg">Welcoming Reception</span>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="relative rounded-2xl overflow-hidden aspect-[4/3] group shadow-md">
              <img src={clinicTreatment} alt="Treatment Room" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white font-serif font-bold text-lg">Advanced Treatment Room</span>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="relative rounded-2xl overflow-hidden aspect-[4/3] group shadow-md">
              <img src={clinicDesk} alt="Consultation" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white font-serif font-bold text-lg">Consultation Desk</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
            
            {/* Contact Form */}
            <div className="lg:w-1/2 p-8 md:p-12">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <h4 className="text-secondary font-bold tracking-wider uppercase text-sm mb-2">Book Appointment</h4>
                <h2 className="text-3xl font-serif font-bold text-foreground mb-6">Schedule Your Visit</h2>
                
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Full Name</label>
                      <Input placeholder="John Doe" className="bg-card" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Phone Number</label>
                      <Input placeholder="95009 91191" className="bg-card" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Treatment Required (Optional)</label>
                    <Input placeholder="e.g. Root Canal, Checkup" className="bg-card" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Preferred Date & Time</label>
                    <div className="grid grid-cols-2 gap-4">
                      <Input type="date" className="bg-card" />
                      <Input type="time" className="bg-card" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Message</label>
                    <Textarea placeholder="Any specific issues you are facing?" className="bg-card min-h-[100px]" />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-lg py-6 text-lg">
                    Request Appointment
                  </Button>
                </form>
              </motion.div>
            </div>

            {/* Info & Map */}
            <div className="lg:w-1/2 bg-accent/30 p-8 md:p-12 flex flex-col">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="space-y-8 flex-grow"
              >
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-6">Contact Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground">Clinic Address</h5>
                        <p className="text-muted-foreground mt-1 leading-relaxed">
                          No. 2, Malar Complex, Vellore - Chennai Rd,<br />
                          near Chittoor Bus Stand, Dharapadvedu,<br />
                          Katpadi, Vellore, Tamil Nadu 632007
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground">Phone</h5>
                        <p className="text-muted-foreground mt-1">95009 91191</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground">Working Hours</h5>
                        <p className="text-muted-foreground mt-1">Monday - Saturday: 9:30 AM - 8:30 PM<br/>Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-grow w-full h-64 rounded-xl overflow-hidden shadow-inner mt-8">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d3888.026362540679!2d79.1352467!3d12.9701764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad47900b998a49%3A0x6b1ea8ea4f9c5222!2sSai%20Kamatchi%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Clinic Location"
                  ></iframe>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111] text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6 bg-white/10 p-2 rounded-lg inline-block">
                <img src={logoPath} alt="Logo" className="h-12 w-auto bg-white rounded p-1" />
                <span className="font-serif font-bold text-lg">Sai Kamatchi Dental Clinic</span>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-sm">
                A premier Root Canal and Implant Centre dedicated to providing expert, painless, and compassionate dental care in Vellore.
              </p>
            </div>
            
            <div>
              <h4 className="font-serif font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-secondary transition-colors">Home</button></li>
                <li><button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-secondary transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-secondary transition-colors">Our Services</button></li>
                <li><button onClick={() => scrollToSection('gallery')} className="text-gray-400 hover:text-secondary transition-colors">Gallery</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-secondary transition-colors">Contact Us</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-serif font-bold text-lg mb-6">Contact Us</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-secondary shrink-0 mt-1" />
                  <span>No. 2, Malar Complex, Vellore - Chennai Rd, near Chittoor Bus Stand, Dharapadvedu, Katpadi, Vellore, 632007</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-secondary shrink-0" />
                  <span>95009 91191</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Sai Kamatchi Dental Clinic. All rights reserved.</p>
            <p className="text-gray-500 text-sm font-medium">Developed By <span className="text-white">Fenzo Web Design</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
