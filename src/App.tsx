import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Search, 
  Zap, 
  Activity, 
  Sparkles, 
  ChevronRight, 
  Github, 
  Linkedin, 
  Mail, 
  Download, 
  ArrowUpRight, 
  Menu, 
  X,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  Smartphone,
  Send,
  Calendar,
  AlertTriangle,
  Users,
  TrendingUp,
  BarChart2,
  ShieldCheck,
  ArrowLeft,
  Sun,
  Moon,
  Image as ImageIcon,
  Utensils,
  Trophy,
  Compass,
  Heart,
  Plus,
  ChevronLeft,
  Flame,
  ChefHat,
  Lock,
  Unlock,
  Camera,
  Trash2
} from 'lucide-react';
import { PROJECTS, SERVICES, EXPERIENCES, TECH_STACK, FULL_NAME, EDUCATION, CERTIFICATIONS } from './constants';
import { Project, Experience, Service, TechItem, Education, Certification } from './types';
// @ts-ignore
import heroImage from './assets/images/regenerated_image_1783882328334.jpg';
// @ts-ignore
import cricketStadiumImg from './assets/images/regenerated_image_1784175492381.png';
// @ts-ignore
import apexLegendsImg from './assets/images/regenerated_image_1784177123259.jpg';
// @ts-ignore
import theSimsImg from './assets/images/regenerated_image_1784177122569.jpg';
// @ts-ignore
import realRacingImg from './assets/images/regenerated_image_1784177124089.avif';
// @ts-ignore
import cauliflowerBitesImg from './assets/images/cauliflower_bites_1783973997676.jpg';
// @ts-ignore
import roopchandFishImg from './assets/images/roopchand_fish_1783974012241.jpg';
// @ts-ignore
import paneerSkewersImg from './assets/images/paneer_skewers_1783974024576.jpg';
// @ts-ignore
import toddyChickenImg from './assets/images/toddy_chicken_1783974037871.jpg';
// @ts-ignore
import eagleImg from './assets/images/images/beyond-the-resume/eagle.jpg';
// @ts-ignore
import travel1Img from './assets/images/images/beyond-the-resume/travel-1.jpg';
// @ts-ignore
import travel2Img from './assets/images/images/beyond-the-resume/travel-2.jpg';
// @ts-ignore
import travel3Img from './assets/images/images/beyond-the-resume/travel-3.jpg';
// @ts-ignore
import meditationImg from './assets/images/images/beyond-the-resume/meditation.jpg';

// --- Components ---

const Navbar = ({ onBack }: { onBack?: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Work', 'Services', 'Experience', 'Contact'];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4 glass-morphism' : 'py-8 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#" 
          className="text-2xl font-display font-bold tracking-tighter text-espresso flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          onClick={(e) => {
            if (onBack) {
              e.preventDefault();
              onBack();
            }
          }}
        >
          {onBack && <span className="text-copper text-lg">←</span>}
          LAKSHMAN ADHIKARI<span className="text-copper">.</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium tracking-wide uppercase hover:text-copper transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-copper transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <motion.a 
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-espresso text-ivory rounded-full text-xs font-bold uppercase tracking-widest hover:bg-copper transition-colors"
          >
            Hire Me
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-espresso" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-ivory border-b border-espresso/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-6">
              {navItems.map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl font-display font-bold uppercase tracking-tight text-espresso hover:text-copper transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 bg-copper/10 text-copper rounded-full text-xs font-bold uppercase tracking-widest mb-6"
          >
            Quality Assurance | Data Analytics | Project Management
          </motion.span>
          <h1 className="text-4xl lg:text-5xl font-display font-bold leading-tight tracking-tight text-black mb-8">
            Leading Teams.<br />
            Improving Processes.<br />
            Delivering Results.
          </h1>
          <p className="text-lg text-espresso/70 max-w-lg mb-10 leading-relaxed font-medium">
            With experience managing cross-functional teams, ensuring product quality, and using data to drive informed decisions, I focus on helping organizations deliver projects efficiently while continuously improving quality and customer experience.
          </p>
          <div className="flex flex-wrap gap-4">
            <motion.a 
              href="#work"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-espresso text-ivory rounded-full font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-copper transition-colors shadow-2xl shadow-espresso/20"
            >
              Explore Cases <ChevronRight size={20} />
            </motion.a>
            <div className="flex items-center space-x-6 px-4">
              <a href="https://github.com/lakshmanadhikari" target="_blank" rel="noreferrer" className="text-espresso/40 hover:text-copper transition-colors"><Github size={24} /></a>
              <a href="https://linkedin.com/in/lakshmanadhikari" target="_blank" rel="noreferrer" className="text-espresso/40 hover:text-copper transition-colors"><Linkedin size={24} /></a>
              <a href="#email-address-p" className="text-espresso/40 hover:text-copper transition-colors"><Mail size={24} /></a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-copper/20 rounded-3xl blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-1000" />
          <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border-2 border-ivory">
            <img 
              src={heroImage} 
              alt="Lakshman Adhikari" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-transparent opacity-40" />
            <div className="absolute bottom-8 left-8 right-8 p-6 glass-morphism rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-copper rounded-full flex items-center justify-center text-ivory">
                  <Cpu size={24} />
                </div>
                <div>
                  <p className="font-display font-bold text-lg">Optimizing pipelines</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
        <div className="w-px h-16 bg-espresso" />
      </div>
    </section>
  );
};

const SectionHeading = ({ 
  number, 
  title, 
  sub, 
  titleColor = "text-espresso", 
  numberColor = "text-warm-gray/30" 
}: { 
  number?: string, 
  title: string, 
  sub?: string, 
  titleColor?: string, 
  numberColor?: string 
}) => (
  <div className="mb-20">
    <div className="flex items-baseline gap-4 mb-2">
      {number && <span className={`text-6xl font-display font-light ${numberColor}`}>{number}</span>}
      <h2 className={`text-5xl md:text-7xl font-display font-bold tracking-tight uppercase ${titleColor}`}>{title}</h2>
    </div>
    {sub && <p className="text-lg text-copper font-medium tracking-widest uppercase ml-2">{sub}</p>}
  </div>
);

const Services = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Calendar': return <Calendar className="text-copper" />;
      case 'Activity': return <Activity className="text-copper" />;
      case 'CheckCircle2': return <CheckCircle2 className="text-copper" />;
      case 'AlertTriangle': return <AlertTriangle className="text-copper" />;
      case 'Users': return <Users className="text-copper" />;
      case 'TrendingUp': return <TrendingUp className="text-copper" />;
      case 'Database': return <Database className="text-copper" />;
      case 'BarChart2': return <BarChart2 className="text-copper" />;
      case 'ShieldCheck': return <ShieldCheck className="text-copper" />;
      case 'Cpu': return <Cpu className="text-copper" />;
      case 'Sparkles': return <Sparkles className="text-copper" />;
      default: return <Search className="text-copper" />;
    }
  };

  return (
    <section id="services" className="py-32 bg-[#0f1e36] text-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Expertise" sub="Technical Capabilities" titleColor="text-white" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="p-8 border border-white/10 rounded-3xl bg-white/5 hover:border-copper/50 hover:bg-white/10 transition-all duration-300 group flex flex-col items-start"
            >
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {getIcon(service.icon)}
              </div>
              <h3 className="text-xl font-display font-bold uppercase tracking-tight text-white mb-4">{service.title}</h3>
              <p className="text-ivory/70 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-copper/5 to-transparent pointer-events-none" />
    </section>
  );
};

const Work = () => {
  return (
    <section id="work" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Featured Cases" sub="Success Stories" />
        
        <div className="grid gap-24">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
            >
              <div className="w-full md:w-3/5 relative group cursor-pointer perspective-1000">
                <motion.div 
                  whileHover={{ rotateY: 5, rotateX: -5, scale: 1.02 }}
                  className="rounded-3xl overflow-hidden shadow-2xl border border-espresso/10 transition-transform duration-700"
                >
                  <img 
                    src={
                      project.id === '1' ? apexLegendsImg :
                      project.id === '2' ? theSimsImg :
                      project.id === '3' ? realRacingImg :
                      project.image
                    } 
                    alt={project.title} 
                    className="w-full aspect-[16/10] object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />

                </motion.div>
                <div className="absolute -bottom-6 -right-6 px-10 py-6 bg-copper text-ivory rounded-2xl shadow-xl z-10 hidden md:block">
                  <p className="text-xs uppercase font-bold tracking-widest opacity-70 mb-1">Key Performance</p>
                  <p className="text-2xl font-display font-bold">{project.metrics}</p>
                </div>
              </div>
              
              <div className="w-full md:w-2/5">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-espresso/5 text-espresso/60 rounded-full text-[10px] font-bold uppercase tracking-wider border border-espresso/10">
                      {tech}
                    </span>
                  ))}
                </div>
                <h3 className="text-4xl font-display font-bold text-espresso mb-4 uppercase leading-none">{project.title}</h3>
                <p className="text-sm uppercase font-bold text-copper tracking-widest mb-6">{project.role}</p>
                <p className="text-espresso/70 leading-relaxed mb-8">{project.description}</p>
                
                <ul className="space-y-4 mb-8">
                  {project.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-copper shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-espresso/80">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceTimeline = () => {
  return (
    <section id="experience" className="py-32 bg-espresso text-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Progression" sub="Career Journey" />
        
        <div className="relative border-l border-ivory/10 ml-8 md:ml-0 md:pl-0">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative pl-12 pb-20 last:pb-0"
            >
              <div className="absolute left-[-5px] top-2 w-[11px] h-[11px] bg-copper rounded-full shadow-[0_0_15px_rgba(184,90,24,0.8)]" />
              <div className="grid md:grid-cols-4 gap-4">
                <div className="md:col-span-1">
                  <span className="text-copper font-bold tracking-widest opacity-80">{exp.years}</span>
                </div>
                <div className="md:col-span-3">
                  <h3 className="text-3xl font-display font-bold uppercase mb-2 group cursor-pointer">
                    {exp.company}
                    <span className="block mt-1 text-sm text-ivory/50 font-normal tracking-wide">{exp.role}</span>
                  </h3>
                  <div className="mt-6 space-y-3">
                    {exp.impact.map((msg, i) => (
                      <p key={i} className="text-sm text-ivory/70 leading-relaxed">
                        - {msg}
                      </p>
                    ))}
                  </div>
                  <div className="mt-8 p-4 bg-ivory/5 border border-ivory/10 rounded-xl max-w-xl">
                    <p className="text-xs italic text-copper">{exp.achievements}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TechStack = () => {
  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-copper mb-4">The Armory</h2>
          <p className="text-4xl md:text-5xl font-display font-bold text-espresso uppercase">Tools of the Trade</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4">
          {TECH_STACK.map((tech) => (
            <motion.div
              key={tech.name}
              whileHover={{ scale: 1.1, rotate: 2 }}
              className={`px-6 py-4 rounded-2xl border flex items-center gap-3 transition-colors ${
                tech.category === 'framework' ? 'bg-copper text-ivory border-copper' :
                tech.category === 'language' ? 'bg-espresso text-ivory border-espresso' :
                'bg-ivory text-espresso border-espresso/10'
              }`}
            >
              <span className="font-bold tracking-tight text-sm uppercase">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EducationAndCerts = () => (
  <section className="py-32 bg-ivory">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-20">
        <div>
          <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-copper mb-6 text-center md:text-left">Foundation</h2>
          <h3 className="text-4xl font-display font-bold text-espresso uppercase mb-12 text-center md:text-left">Academic Background</h3>
          <div className="space-y-12">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="group">
                <p className="text-copper font-bold tracking-widest text-sm mb-2">{edu.years}</p>
                <h4 className="text-2xl font-display font-bold text-espresso uppercase group-hover:text-copper transition-colors">{edu.school}</h4>
                <p className="text-espresso/60 font-medium">{edu.degree}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-copper mb-6 text-center md:text-left">Validation</h2>
          <h3 className="text-4xl font-display font-bold text-espresso uppercase mb-12 text-center md:text-left">Professional Credentials</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CERTIFICATIONS.map((cert, idx) => (
              <div key={idx} className="p-6 border border-espresso/10 rounded-2xl flex items-center gap-4 hover:border-copper transition-colors bg-white/50">
                <div className="w-8 h-8 rounded-full bg-copper/10 flex items-center justify-center text-copper shrink-0">
                  <CheckCircle2 size={16} />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-tight text-espresso leading-tight">{cert.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="pt-20 pb-32 bg-charcoal text-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <p className="text-5xl md:text-7xl font-display font-bold uppercase leading-none mb-12">
              Let's <span className="text-copper italic">Architect</span> <br />
              Excellence.
            </p>
            
            <div className="space-y-8 mt-12">
              <a href="mailto:lakshmanadhikari@gmail.com" className="group flex items-center gap-6">
                <div className="w-16 h-16 bg-ivory/5 border border-ivory/10 rounded-full flex items-center justify-center transition-colors group-hover:bg-copper group-hover:border-copper">
                  <Mail />
                </div>
                <div>
                  <p className="text-xs uppercase font-bold text-ivory/40 tracking-widest">Shoot an email</p>
                  <p id="email-address-p" className="text-2xl font-display font-medium">lakshmanadhikari@gmail.com</p>
                </div>
              </a>
              <a href="https://linkedin.com/in/lakshmanadhikari" target="_blank" rel="noreferrer" className="group flex items-center gap-6">
                <div className="w-16 h-16 bg-ivory/5 border border-ivory/10 rounded-full flex items-center justify-center transition-colors group-hover:bg-copper group-hover:border-copper">
                  <Linkedin />
                </div>
                <div>
                  <p className="text-xs uppercase font-bold text-ivory/40 tracking-widest">Network on LinkedIn</p>
                  <p className="text-2xl font-display font-medium">/in/lakshmanadhikari</p>
                </div>
              </a>
            </div>
          </div>
          
          <div className="p-10 bg-espresso border-2 border-copper/30 rounded-3xl shadow-[0_0_50px_rgba(184,90,24,0.15)] relative overflow-hidden transition-all duration-500 hover:shadow-[0_0_60px_rgba(184,90,24,0.25)] hover:border-copper/50">
            {/* Elegant top accent light beam */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-copper to-transparent" />
            
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-xl font-display font-bold uppercase tracking-tight text-white">Direct Contact Channel</h4>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-copper/10 border border-copper/30 rounded-full text-[10px] font-bold text-copper uppercase tracking-wider animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-copper" /> Primary Inbox
              </span>
            </div>

            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 bg-copper/20 text-copper rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send size={28} />
                </div>
                <h5 className="text-2xl font-display font-bold uppercase mb-2">Mail Client Triggered</h5>
                <p className="text-ivory/70 max-w-sm mx-auto mb-8">
                  Your email client has been launched with your pre-filled message. Please hit send in your email application.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-xs uppercase font-bold tracking-widest text-copper hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form className="space-y-6" onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get('name');
                const email = formData.get('email');
                const message = formData.get('message');
                window.location.href = `mailto:lakshmanadhikari@gmail.com?subject=Message from ${name}&body=${encodeURIComponent(message as string)}%0A%0AReply to: ${email}`;
                setSubmitted(true);
              }}>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-ivory/50">Full Name</label>
                  <input name="name" required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-copper focus:ring-4 focus:ring-copper/20 outline-none transition-all text-white placeholder-white/30" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-ivory/50">Your Email Id</label>
                  <input name="email" required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-copper focus:ring-4 focus:ring-copper/20 outline-none transition-all text-white placeholder-white/30" placeholder="john@company.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-ivory/50">Write Your Message</label>
                  <textarea name="message" required rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-copper focus:ring-4 focus:ring-copper/20 outline-none transition-all resize-none text-white placeholder-white/30" placeholder="Hi Lakshman, I'd like to connect regarding..." />
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-5 bg-copper text-ivory rounded-full font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-xl shadow-copper/20 hover:bg-bronze transition-colors"
                  type="submit"
                >
                  Send Message <Send size={18} />
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 bg-charcoal text-ivory border-t border-ivory/5">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="text-center md:text-left">
        <p className="text-3xl font-display font-bold tracking-tighter mb-2">LAKSHMAN ADHIKARI<span className="text-copper">.</span></p>
        <p className="text-xs text-ivory/30 uppercase tracking-[0.3em]">PM|QA|DA</p>
      </div>
      
      <div className="flex gap-8">
        <a href="#" className="text-xs uppercase font-bold tracking-widest text-ivory/50 hover:text-copper transition-colors">LinkedIn</a>
        <a href="https://github.com/LakshmanAdhikari" target="_blank" rel="noopener noreferrer" className="text-xs uppercase font-bold tracking-widest text-ivory/50 hover:text-copper transition-colors">GitHub</a>
      </div>
      
      <p className="text-xs text-ivory/40">
        © {new Date().getFullYear()} Crafted by {FULL_NAME}.
      </p>
    </div>
  </footer>
);

const Portfolio = ({ onBack }: { onBack: () => void }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative bg-ivory">
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-copper z-[60] origin-left" style={{ scaleX }} />
      <Navbar onBack={onBack} />
      <main>
        <Hero />
        <Services />
        <Work />
        <ExperienceTimeline />
        <EducationAndCerts />
        <TechStack />
        <Contact />
      </main>
      <Footer />
      
      {/* Dynamic Cursor Accent */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[100] hidden lg:block">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-copper/5 rounded-full blur-[120px] mix-blend-soft-light animate-pulse" />
      </div>
    </div>
  );
};

const Landing = ({ onSelect }: { onSelect: (view: 'professional' | 'personal') => void }) => {
  const [hovered, setHovered] = useState<'left' | 'right' | null>(null);

  return (
    <div className="relative w-full h-screen bg-white overflow-hidden flex flex-col items-center justify-center font-sans">
      
      {/* Left Aura (Professional - Cool Blue) */}
      <motion.div 
        animate={{ 
          scale: hovered === 'left' ? 1.2 : [1, 1.05, 1],
          opacity: hovered === 'left' ? 0.5 : 0.2,
        }}
        transition={{ 
          scale: hovered === 'left' ? { duration: 0.8, ease: "easeOut" } : { duration: 8, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 0.8 }
        }}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/4 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-blue-300 rounded-full blur-[100px] md:blur-[150px] pointer-events-none"
      />
      
      {/* Right Aura (Personal - Warm Peach) */}
      <motion.div 
        animate={{ 
          scale: hovered === 'right' ? 1.2 : [1, 1.05, 1],
          opacity: hovered === 'right' ? 0.6 : 0.2,
        }}
        transition={{ 
          scale: hovered === 'right' ? { duration: 0.8, ease: "easeOut" } : { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 },
          opacity: { duration: 0.8 }
        }}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-[#ffbfa3] rounded-full blur-[100px] md:blur-[150px] pointer-events-none"
      />

      {/* Center Text */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 mb-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-2xl md:text-4xl font-display font-medium tracking-[0.2em] text-gray-900 mb-4"
        >
          LAKSHMAN ADHIKARI
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-500 font-light max-w-md mx-auto"
        >
          Building robust systems.<br/>Exploring the human experience.
        </motion.p>
      </div>

      {/* Options */}
      <div className="relative z-10 flex flex-col sm:flex-row gap-6 sm:gap-12 w-full max-w-3xl justify-center px-6">
        <motion.button
          onClick={() => onSelect('professional')}
          onHoverStart={() => setHovered('left')}
          onHoverEnd={() => setHovered(null)}
          whileHover={{ scale: 1.05, z: 20, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-5 rounded-2xl bg-white/70 backdrop-blur-md border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-gray-800 font-medium tracking-wide flex-1 max-w-[280px] transition-colors"
        >
          The Professional Realm
        </motion.button>
        
        <motion.button
          onClick={() => onSelect('personal')}
          onHoverStart={() => setHovered('right')}
          onHoverEnd={() => setHovered(null)}
          whileHover={{ scale: 1.05, z: 20, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-5 rounded-2xl bg-white/70 backdrop-blur-md border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-gray-800 font-medium tracking-wide flex-1 max-w-[280px] transition-colors"
        >
          Beyond the Resume
        </motion.button>
      </div>
    </div>
  );
};

const beyondResumeImages = {
  wildSide: eagleImg,

  wanderer: [
    travel1Img,
    travel2Img,
    travel3Img
  ],

  meditative: meditationImg
};

class WebAudioEngine {
  private ctx: AudioContext | null = null;
  private sizzleNode: AudioBufferSourceNode | null = null;
  private sizzleGain: GainNode | null = null;
  private zenOscs: OscillatorNode[] = [];
  private zenGain: GainNode | null = null;
  private noiseNode: AudioBufferSourceNode | null = null;

  constructor() {}

  private initCtx() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  private getNoiseBuffer(): AudioBuffer {
    if (!this.ctx) throw new Error("AudioContext not initialized");
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  playPing() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(1400 + Math.random() * 300, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(700, this.ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.16);
    } catch (e) {
      console.warn("Audio failed", e);
    }
  }

  playCrunch() {
    try {
      this.initCtx();
      if (!this.ctx) return;

      const buffer = this.getNoiseBuffer();
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(250, this.ctx.currentTime);
      filter.Q.setValueAtTime(3.0, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.18);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start();
      noise.stop(this.ctx.currentTime + 0.2);

      const sub = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      sub.frequency.setValueAtTime(95, this.ctx.currentTime);
      sub.frequency.linearRampToValueAtTime(45, this.ctx.currentTime + 0.15);
      subGain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      subGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
      sub.connect(subGain);
      subGain.connect(this.ctx.destination);
      sub.start();
      sub.stop(this.ctx.currentTime + 0.2);
    } catch (e) {
      console.warn("Audio failed", e);
    }
  }

  startSizzle() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      this.stopSizzle();

      const buffer = this.getNoiseBuffer();
      
      this.sizzleNode = this.ctx.createBufferSource();
      this.sizzleNode.buffer = buffer;
      this.sizzleNode.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.setValueAtTime(2500, this.ctx.currentTime);

      this.sizzleGain = this.ctx.createGain();
      this.sizzleGain.gain.setValueAtTime(0.12, this.ctx.currentTime);

      this.sizzleNode.connect(filter);
      filter.connect(this.sizzleGain);
      this.sizzleGain.connect(this.ctx.destination);
      
      this.sizzleNode.start();

      const subFlame = this.ctx.createOscillator();
      const subFlameGain = this.ctx.createGain();
      subFlame.type = "triangle";
      subFlame.frequency.setValueAtTime(65, this.ctx.currentTime);
      subFlameGain.gain.setValueAtTime(0.05, this.ctx.currentTime);
      subFlame.connect(subFlameGain);
      subFlameGain.connect(this.ctx.destination);
      subFlame.start();

      (this as any)._subFlame = subFlame;
      (this as any)._subFlameGain = subFlameGain;
    } catch (e) {
      console.warn("Audio failed", e);
    }
  }

  stopSizzle() {
    try {
      if (this.sizzleNode) {
        this.sizzleNode.stop();
        this.sizzleNode.disconnect();
        this.sizzleNode = null;
      }
      if (this.sizzleGain) {
        this.sizzleGain.disconnect();
        this.sizzleGain = null;
      }
      if ((this as any)._subFlame) {
        try {
          (this as any)._subFlame.stop();
          (this as any)._subFlame.disconnect();
        } catch(e){}
        (this as any)._subFlame = null;
      }
      if ((this as any)._subFlameGain) {
        try {
          (this as any)._subFlameGain.disconnect();
        } catch(e){}
        (this as any)._subFlameGain = null;
      }
    } catch (e) {
      console.warn("Audio stop failed", e);
    }
  }

  playZenPhase(phase: "inhale" | "hold" | "exhale", vibe: "forest" | "sunset" | "cosmic") {
    try {
      this.initCtx();
      if (!this.ctx) return;
      this.stopZen();

      this.zenGain = this.ctx.createGain();
      this.zenGain.gain.setValueAtTime(0.001, this.ctx.currentTime);

      let freqs = [196.00, 246.94, 293.66, 392.00];
      if (vibe === "sunset") {
        freqs = [174.61, 220.00, 261.63, 329.63];
      } else if (vibe === "cosmic") {
        freqs = [130.81, 155.56, 196.00, 233.08, 293.66];
      }

      const activeOscs: OscillatorNode[] = [];

      if (phase === "inhale") {
        freqs.forEach((f, i) => {
          const osc = this.ctx!.createOscillator();
          osc.type = i % 2 === 0 ? "sine" : "triangle";
          osc.frequency.setValueAtTime(f, this.ctx!.currentTime);
          osc.frequency.linearRampToValueAtTime(f * 1.004, this.ctx!.currentTime + 4.0);

          const oGain = this.ctx!.createGain();
          oGain.gain.setValueAtTime(0.02 / freqs.length, this.ctx!.currentTime);
          oGain.gain.exponentialRampToValueAtTime(0.12 / freqs.length, this.ctx!.currentTime + 4.0);

          osc.connect(oGain);
          oGain.connect(this.zenGain!);
          osc.start();
          activeOscs.push(osc);
        });

        this.zenGain.gain.linearRampToValueAtTime(1.0, this.ctx.currentTime + 3.9);
      } 
      else if (phase === "hold") {
        freqs.forEach((f, i) => {
          const osc = this.ctx!.createOscillator();
          osc.type = "sine";
          const baseFreq = i === 0 ? f / 2 : f;
          osc.frequency.setValueAtTime(baseFreq, this.ctx!.currentTime);

          const mod = this.ctx!.createOscillator();
          const modGain = this.ctx!.createGain();
          mod.frequency.setValueAtTime(0.5, this.ctx!.currentTime);
          modGain.gain.setValueAtTime(1.5, this.ctx!.currentTime);
          
          mod.connect(modGain);
          modGain.connect(osc.frequency);
          
          mod.start();
          (osc as any)._mod = mod;

          const oGain = this.ctx!.createGain();
          oGain.gain.setValueAtTime(0.07 / freqs.length, this.ctx!.currentTime);
          
          osc.connect(oGain);
          oGain.connect(this.zenGain!);
          osc.start();
          activeOscs.push(osc);
        });

        this.zenGain.gain.setValueAtTime(1.0, this.ctx.currentTime);
        this.zenGain.gain.linearRampToValueAtTime(0.7, this.ctx.currentTime + 1.0);
        this.zenGain.gain.linearRampToValueAtTime(1.0, this.ctx.currentTime + 2.0);
      } 
      else if (phase === "exhale") {
        freqs.forEach((f, i) => {
          const osc = this.ctx!.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, this.ctx!.currentTime);
          osc.frequency.exponentialRampToValueAtTime(f * 0.9, this.ctx!.currentTime + 8.0);

          const oGain = this.ctx!.createGain();
          oGain.gain.setValueAtTime(0.08 / freqs.length, this.ctx!.currentTime);
          oGain.gain.exponentialRampToValueAtTime(0.001, this.ctx!.currentTime + 7.8);

          osc.connect(oGain);
          oGain.connect(this.zenGain!);
          osc.start();
          activeOscs.push(osc);
        });

        try {
          const buffer = this.getNoiseBuffer();
          const noise = this.ctx.createBufferSource();
          noise.buffer = buffer;
          noise.loop = true;

          const windFilter = this.ctx.createBiquadFilter();
          windFilter.type = "bandpass";
          windFilter.frequency.setValueAtTime(400, this.ctx.currentTime);
          windFilter.Q.setValueAtTime(1.5, this.ctx.currentTime);
          windFilter.frequency.exponentialRampToValueAtTime(180, this.ctx.currentTime + 7.8);

          const windGain = this.ctx.createGain();
          windGain.gain.setValueAtTime(0.05, this.ctx.currentTime);
          windGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 7.8);

          noise.connect(windFilter);
          windFilter.connect(windGain);
          windGain.connect(this.zenGain);
          
          noise.start();
          this.noiseNode = noise;
        } catch(e){}

        this.zenGain.gain.setValueAtTime(0.8, this.ctx.currentTime);
        this.zenGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 7.9);
      }

      this.zenGain.connect(this.ctx.destination);
      this.zenOscs = activeOscs;
    } catch (e) {
      console.warn("Audio Zen failed", e);
    }
  }

  stopZen() {
    try {
      this.zenOscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
          if ((osc as any)._mod) {
            (osc as any)._mod.stop();
            (osc as any)._mod.disconnect();
          }
        } catch (e) {}
      });
      this.zenOscs = [];
      if (this.noiseNode) {
        try {
          this.noiseNode.stop();
          this.noiseNode.disconnect();
        } catch(e){}
        this.noiseNode = null;
      }
      if (this.zenGain) {
        this.zenGain.disconnect();
        this.zenGain = null;
      }
    } catch (e) {
      console.warn("Audio stopZen failed", e);
    }
  }
}

const audioSynth = new WebAudioEngine();

const PersonalRealm = ({ onBack }: { onBack: () => void }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedDish, setSelectedDish] = useState(0);
  const [isWorkshopOpen, setIsWorkshopOpen] = useState(false);

  // Cricket states
  const [cricketState, setCricketState] = useState({
    runsNeeded: 12,
    ballsRemaining: 6,
    resultMessage: "Ready for the final over! 🏏",
    isSimulating: false,
    scoreHistory: [] as string[]
  });

  // Eagle states
  const [eagleMouseCoords, setEagleMouseCoords] = useState({ x: 0, y: 0 });
  const [eagleImageError, setEagleImageError] = useState(false);
  const [eagleCareStage, setEagleCareStage] = useState<number>(0); // 0: Spot, 1: Treatment, 2: Feed/Nourish, 3: Wing practice, 4: Released (revealed!)
  const [eagleFlaps, setEagleFlaps] = useState<number>(0);
  const [eagleFeedback, setEagleFeedback] = useState<string>("An injured eagle is spotted in the forest canopy. Can you rescue and nurse it back to health?");

  // Travel/Wanderer states
  const [wandererImageErrors, setWandererImageErrors] = useState<boolean[]>([false, false, false]);
  const [activeLightboxImage, setActiveLightboxImage] = useState<string | null>(null);

  // Meditative states
  const [meditativeImageError, setMeditativeImageError] = useState(false);
  const [isMeditating, setIsMeditating] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [breathSeconds, setBreathSeconds] = useState(4);
  const [completedBreaths, setCompletedBreaths] = useState(0);
  const [meditationVibe, setMeditationVibe] = useState<"forest" | "sunset" | "cosmic">("forest");

  useEffect(() => {
    if (!isMeditating) {
      setBreathingPhase("inhale");
      setBreathSeconds(4);
      setCompletedBreaths(0);
      return;
    }

    const timer = setInterval(() => {
      setBreathSeconds((prev) => {
        if (prev <= 1) {
          let nextPhase: "inhale" | "hold" | "exhale" = "inhale";
          setBreathingPhase((phase) => {
            if (phase === "inhale") {
              nextPhase = "hold";
              setBreathSeconds(7);
            } else if (phase === "hold") {
              nextPhase = "exhale";
              setBreathSeconds(8);
            } else {
              nextPhase = "inhale";
              setCompletedBreaths((c) => c + 1);
              setBreathSeconds(4);
            }
            return nextPhase;
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isMeditating]);

  // Load initial uploaded dish images from localStorage if any
  const [dishImages, setDishImages] = useState<string[]>(() => {
    try {
      const saved = [];
      for (let i = 0; i < 4; i++) {
        saved.push(localStorage.getItem(`dish_img_${i}`) || "");
      }
      return saved;
    } catch (e) {
      return ["", "", "", ""];
    }
  });

  // State for spice levels of each dish
  const [spiceLevels, setSpiceLevels] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem("dish_spices");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [3, 4, 2, 5];
  });

  // State for garnishes of each dish
  const [garnishOptions, setGarnishOptions] = useState<string[][]>(() => {
    try {
      const saved = localStorage.getItem("dish_garnishes");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [
      ["Fresh Cilantro 🌿", "Squeeze of Lime 🍋"],
      ["Squeeze of Lime 🍋", "Mustard Paste 🧄"],
      ["Fresh Cream 🥛", "Cilantro Sprigs 🌿"],
      ["Curry Leaves 🌿", "Lime Squeeze 🍋"]
    ];
  });

  // Cooking state for simulator
  const [cookingProgress, setCookingProgress] = useState<number | null>(null);
  const [cookingStage, setCookingStage] = useState<string>("");
  const [isCooking, setIsCooking] = useState<boolean>(false);

  // Zen meditation breathing sound controller
  useEffect(() => {
    if (isMeditating) {
      audioSynth.playZenPhase(breathingPhase, meditationVibe);
    } else {
      audioSynth.stopZen();
    }
    return () => {
      audioSynth.stopZen();
    };
  }, [isMeditating, breathingPhase, meditationVibe]);

  // Sizzling cooking sound controller
  useEffect(() => {
    if (isCooking) {
      audioSynth.startSizzle();
    } else {
      audioSynth.stopSizzle();
    }
    return () => {
      audioSynth.stopSizzle();
    };
  }, [isCooking]);

  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // New fun interactive states
  interface GarnishParticle {
    id: number;
    emoji: string;
    x: number;
    y: number;
    rotate: number;
    scale: number;
  }
  const [particles, setParticles] = useState<GarnishParticle[]>([]);
  
  interface BiteParticle {
    id: number;
    emoji: string;
    x: number;
    y: number;
    vx: number;
    vy: number;
  }
  const [biteParticles, setBiteParticles] = useState<BiteParticle[]>([]);
  const [isChomping, setIsChomping] = useState(false);

  const [showScorecard, setShowScorecard] = useState(false);
  const [biteCount, setBiteCount] = useState(0);
  const [scorecardData, setScorecardData] = useState<{
    stars: number;
    title: string;
    description: string;
  } | null>(null);

  const DEFAULT_DISH_IMAGES = [
    cauliflowerBitesImg,
    roopchandFishImg,
    paneerSkewersImg,
    toddyChickenImg
  ];

  const dishes = [
    { 
      name: 'Chilli Cauliflower Bites', 
      desc: 'Crispy, hot sweet-spicy cauliflower florets tossed with garlic and peppers.',
      cuisine: 'Indo-Chinese Fusion 🇨🇳🇮🇳',
      difficulty: 'Medium (3/5)',
      difficultyVal: 3,
      chefNote: 'Flash-fry the florets at ultra-high heat to lock in the crunch before coating them in the sticky, sweet-spicy garlic glaze.'
    },
    { 
      name: 'Roopchand Fish', 
      desc: 'Shallow-fried whole Roopchand fish, deeply marinated with rich regional spices.',
      cuisine: 'Bengali Coastal 🐟🇧🇩',
      difficulty: 'Challenging (5/5)',
      difficultyVal: 5,
      chefNote: 'Diagonal scores allow mustard oil and a red Kashmiri rub to penetrate. Shallow fry until the skin crackles like glass.'
    },
    { 
      name: 'Paneer', 
      desc: 'Pan-seared spiced cottage cheese cubes, dry-tossed with aromatic herbs and sweet bell peppers.',
      cuisine: 'North Indian Punjabi 🧀🇮🇳',
      difficulty: 'Easy (2/5)',
      difficultyVal: 2,
      chefNote: 'Pan-sear the paneer cubes over medium-high heat. Skipping gravy and cream keeps the outer edges perfectly crisp while the inside remains soft and pillowy.'
    },
    { 
      name: 'Toddy Chicken', 
      desc: 'Countryside chicken slow-cooked in freshly tapped palm toddy instead of water, a rustic recipe bursting with authentic village flavors.',
      cuisine: 'Telangana Countryside 🍗🌴',
      difficulty: 'Expert (4/5)',
      difficultyVal: 4,
      chefNote: 'Slow-simmered in clay pots over open simulated wood fire, utilizing raw green chilies and tangy palm toddy vinegar.'
    }
  ];

  const dishGarnishLists = [
    ["Fresh Cilantro 🌿", "Extra Chili Flakes 🌶️", "Squeeze of Lime 🍋", "Roasted Garlic 🧄"],
    ["Squeeze of Lime 🍋", "Mustard Paste 🧄", "Curry Leaves 🌿", "Spiced Oil 🛢️"],
    ["Grated Ginger 🫚", "Diced Peppers 🫑", "Cilantro Sprigs 🌿", "Kasoori Methi 🍃"],
    ["Curry Leaves 🌿", "Crushed Black Pepper 🧂", "Lime Squeeze 🍋", "Fried Onions 🧅"]
  ];

  const triggerSprinkle = (garnish: string) => {
    // Play synthesized garnish tinkle sound
    audioSynth.playPing();
    const emojiMatch = garnish.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]|\p{Emoji}/u);
    const emoji = emojiMatch ? emojiMatch[0] : "🌿";
    const newParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      emoji,
      x: Math.random() * 85 + 7.5, // 7.5% to 92.5%
      y: Math.random() * -30 - 10,  // start above (-10% to -40%)
      rotate: Math.random() * 360,
      scale: Math.random() * 0.5 + 0.8,
    }));
    setParticles(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 1800);
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        if (base64) {
          const newImages = [...dishImages];
          newImages[selectedDish] = base64;
          setDishImages(newImages);
          try {
            localStorage.setItem(`dish_img_${selectedDish}`, base64);
          } catch (err) {
            console.warn("Storage quota limit hit", err);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearImage = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    const newImages = [...dishImages];
    newImages[idx] = "";
    setDishImages(newImages);
    try {
      localStorage.removeItem(`dish_img_${idx}`);
    } catch (err) {
      console.error(err);
    }
  };

  const toggleGarnish = (garnish: string) => {
    if (isCooking) return;
    const currentGarnishes = garnishOptions[selectedDish] || [];
    let updatedGarnishes: string[];
    let adding = false;
    if (currentGarnishes.includes(garnish)) {
      updatedGarnishes = currentGarnishes.filter(item => item !== garnish);
    } else {
      updatedGarnishes = [...currentGarnishes, garnish];
      adding = true;
    }
    const newGarnishOptions = [...garnishOptions];
    newGarnishOptions[selectedDish] = updatedGarnishes;
    setGarnishOptions(newGarnishOptions);
    try {
      localStorage.setItem("dish_garnishes", JSON.stringify(newGarnishOptions));
    } catch (e) {}

    if (adding) {
      triggerSprinkle(garnish);
    }
  };

  const handleSpiceChange = (level: number) => {
    if (isCooking) return;
    const newSpices = [...spiceLevels];
    newSpices[selectedDish] = level;
    setSpiceLevels(newSpices);
    try {
      localStorage.setItem("dish_spices", JSON.stringify(newSpices));
    } catch (e) {}
  };

  const getSpiceLabel = (level: number) => {
    switch(level) {
      case 1: return "Barely warm 🥛";
      case 2: return "Mild sizzle 🌶️";
      case 3: return "Local favourite 🔥";
      case 4: return "Tears of joy 🥵";
      case 5: return "Fire department notified! 🌋";
      default: return "Medium";
    }
  };

  const getGourmetReview = (dishIdx: number, spice: number, garnishes: string[]) => {
    let title = "Talented Cook 🍳";
    let description = "A delightful simulation! The aroma is inviting, and the staging shows a genuine love for gourmet experimentation.";
    const score = 1 + (garnishes.length > 0 ? 1 : 0) + (spice === 3 || spice === 4 ? 1 : 0);
    
    if (score === 3) {
      title = "Executive Chef Masterpiece 🌟🏆";
      if (dishIdx === 0) {
        description = "Mouthwatering! The Chilli Cauliflower Bites have an impeccable sweet-and-spicy balance, glistening with that gorgeous dark-red glaze, and crowned with your hand-selected toppings. Outstanding!";
      } else if (dishIdx === 1) {
        description = "Sensational! The whole shallow-fried Roopchand fish is cooked to crispy perfection, paired exquisitely with the regional spices and the lemon-onion-snowman garnish work. Truly 5-star standard!";
      } else if (dishIdx === 2) {
        description = "A culinary masterpiece! The paneer cottage cheese cubes are wonderfully tender on the inside, with a perfect dry-spiced golden outer crust and vibrant fresh toppings. Masterclass!";
      } else {
        description = "Spectacular rustic Toddy Chicken! Simmered to deep perfection over simulated wood-fire, releasing absolute smoke-infused magic with curry leaves and onions. Pure heaven!";
      }
    } else if (score === 2) {
      title = "Professional Sous Chef 👨🍳";
      description = "Very well made! Spices are highly balanced and the toppings add wonderful fresh notes. A tiny bit more garnishing could elevate this to fine-dining levels.";
    } else {
      title = "Enthusiastic Line Cook 🥗";
      description = "Good effort! The core ingredients are seasoned nicely, though adding a couple more garnish toppings and dialing the spice level could bring out the true depth of regional flavors.";
    }
    
    return { stars: Math.max(1, score), title, description };
  };

  const startCooking = () => {
    if (isCooking) return;
    setIsCooking(true);
    setCookingProgress(5);
    setBiteCount(0);
    setShowScorecard(false);
    setCookingStage("🔥 Igniting burner and preheating chef's skillet...");
    
    setTimeout(() => {
      setCookingProgress(25);
      setCookingStage(`🧅 Sizzling aromatics & base ingredients for "${dishes[selectedDish].name}"...`);
    }, 1000);

    setTimeout(() => {
      setCookingProgress(55);
      const level = spiceLevels[selectedDish];
      setCookingStage(`🌶️ Infusing heat: Spice level set to ${level}/5 (${getSpiceLabel(level)})...`);
    }, 2200);

    setTimeout(() => {
      setCookingProgress(80);
      const garnishes = garnishOptions[selectedDish] || [];
      const garnishText = garnishes.length > 0 ? garnishes.join(", ") : "pure love";
      setCookingStage(`🌿 Simmering and scattering toppings: ${garnishText}...`);
    }, 3400);

    setTimeout(() => {
      setCookingProgress(100);
      const level = spiceLevels[selectedDish];
      const garnishes = garnishOptions[selectedDish] || [];
      const review = getGourmetReview(selectedDish, level, garnishes);
      setScorecardData(review);
      setCookingStage(`✨ Plated beautifully! Gourmet Score: ${"⭐".repeat(review.stars)} (${review.stars}/3 Stars)`);
    }, 4600);

    setTimeout(() => {
      setIsCooking(false);
      setCookingProgress(null);
      setCookingStage("");
      setShowScorecard(true);
    }, 6200);
  };

  const travelSlides = [
    {
      title: "Mountain Treks",
      desc: "Navigating remote high-altitude routes, mountain passes, and snowy alpine vistas.",
      tag: "Himalayas"
    },
    {
      title: "Coastal Escapes",
      desc: "Chasing sunset views, feeling ocean breezes, and exploring local fishing culture.",
      tag: "Arabian Coast"
    },
    {
      title: "Cultural Heartlands",
      desc: "Unlocking historic temple towns, traditional markets, and authentic food spots.",
      tag: "Kathmandu Valley"
    }
  ];



  const simulateBall = () => {
    if (cricketState.ballsRemaining <= 0 || cricketState.runsNeeded <= 0) {
      setCricketState({
        runsNeeded: 12,
        ballsRemaining: 6,
        resultMessage: "New Match Setup: 12 runs needed off the final over!",
        isSimulating: false,
        scoreHistory: []
      });
      return;
    }

    const outcomes = [
      { runs: 6, msg: "💥 SMASHED! Out of the ground! SIX! Over the cow corner!" },
      { runs: 4, msg: "⚡ Elegant cover drive! Beats the fielder at deep point. FOUR!" },
      { runs: 1, msg: "🏃 Quick single! Diving at the bowler's end, SAFE!" },
      { runs: 2, msg: "✨ Tucked off the hip! Excellent running, back for a brace!" },
      { runs: 0, msg: "❌ Absolute beauty! Beaten by pace and swing. DOT BALL." }
    ];

    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];
    const newRunsNeeded = Math.max(0, cricketState.runsNeeded - outcome.runs);
    const newBallsRemaining = cricketState.ballsRemaining - 1;

    let finalMsg = outcome.msg;
    if (newRunsNeeded === 0) {
      finalMsg = "🏆 VICTORY! Match won with a grand strike! Magnificent batting!";
    } else if (newBallsRemaining === 0) {
      finalMsg = "💔 HEARTBREAK! Final delivery done, short of target by " + newRunsNeeded + " runs. What a thriller!";
    }

    setCricketState(prev => ({
      runsNeeded: newRunsNeeded,
      ballsRemaining: newBallsRemaining,
      resultMessage: finalMsg,
      isSimulating: false,
      scoreHistory: [...prev.scoreHistory, outcome.runs === 0 ? "Dot" : outcome.runs === 6 ? "6️⃣" : outcome.runs === 4 ? "4️⃣" : `${outcome.runs}r`]
    }));
  };

  const currentThemeBg = isDarkMode ? "bg-[#141210]" : "bg-[#FAF8F5]";
  const currentThemeText = isDarkMode ? "text-[#EBE5DC]" : "text-espresso";
  const currentThemeSubtext = isDarkMode ? "text-[#C5BDB2]" : "text-espresso/70";
  const currentThemeCard = isDarkMode ? "bg-white/[0.04] border-white/10 shadow-[0_12px_45px_rgba(0,0,0,0.4)]" : "bg-white border-espresso/10 shadow-[0_12px_40px_rgba(0,0,0,0.02)]";
  const currentThemePlaceholder = isDarkMode ? "bg-white/[0.02] border-white/10" : "bg-espresso/[0.02] border-espresso/10";

  return (
    <div className={`min-h-screen ${currentThemeBg} ${currentThemeText} transition-colors duration-500 font-sans pb-24 relative overflow-hidden`}>
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className={`absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[150px] transition-colors duration-500 ${isDarkMode ? 'bg-copper/5' : 'bg-copper/3'}`} />
        <div className={`absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full blur-[150px] transition-colors duration-500 ${isDarkMode ? 'bg-bronze/5' : 'bg-bronze/3'}`} />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 relative z-10">
        {/* Navigation & Header Controls */}
        <div className="flex justify-between items-center mb-16">
          <motion.button 
            onClick={onBack}
            whileHover={{ x: -4 }}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-copper hover:text-bronze transition-colors"
          >
            <ArrowLeft size={16} /> Back to Gateway
          </motion.button>

          {/* Light/Dark Toggle */}
          <motion.button
            onClick={() => setIsDarkMode(!isDarkMode)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`p-3 rounded-full border transition-all duration-300 flex items-center justify-center ${isDarkMode ? 'bg-white/10 border-white/10 text-[#FFD700]' : 'bg-espresso/5 border-espresso/10 text-copper hover:bg-espresso/10'}`}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>
        </div>

        {/* Section Hero */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-3 py-1 bg-copper/10 text-copper rounded-full text-[10px] font-bold uppercase tracking-widest mb-4"
          >
            Lifestyle & Interests
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold uppercase tracking-tight mb-6 leading-none"
          >
            Beyond the <span className="text-copper italic font-normal">Resume</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-base md:text-lg lg:text-xl font-light ${currentThemeSubtext} leading-relaxed`}
          >
            There's more to me than projects, sprints, and dashboards. Here's what keeps me curious, creative, and energized outside of work.
          </motion.p>
        </div>

        {/* 4 Interactive Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* CARD 1: 👨🍳 The Cook */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -2 }}
            className={`p-8 md:p-10 rounded-[24px] ${currentThemeCard} transition-all duration-300 flex flex-col h-full relative overflow-hidden`}
          >
            {!isWorkshopOpen ? (
              <div className="space-y-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-display font-bold mt-1">👨‍🍳 The Cook</h3>
                      <p className="text-xs font-bold uppercase tracking-widest text-copper mt-1">A few favorites from my kitchen.</p>
                    </div>
                    <div className="p-3 rounded-xl bg-copper/10 text-copper animate-pulse">
                      <ChefHat size={20} />
                    </div>
                  </div>
                  <p className={`text-sm ${currentThemeSubtext} leading-relaxed mb-6`}>
                    Away from project plans and dashboards, you'll often find me experimenting with flavors in the kitchen. These are a few of the dishes I've enjoyed creating over the years. Tap on any dish to explore, interact, and have a little fun customizing it - just like a chef would.
                  </p>
                </div>

                {/* 2x2 Grid of Recipe Cards */}
                <div className="grid grid-cols-2 gap-4 flex-1">
                  {dishes.map((dish, idx) => {
                    const dishImg = DEFAULT_DISH_IMAGES[idx];
                    const spice = spiceLevels[idx] || 3;
                    return (
                      <motion.button
                        key={idx}
                        onClick={() => {
                          setSelectedDish(idx);
                          setIsWorkshopOpen(true);
                          setShowScorecard(false);
                          setBiteCount(0);
                        }}
                        whileHover={{ 
                          scale: 1.03, 
                          y: -2,
                          boxShadow: "0px 0px 20px rgba(212, 117, 65, 0.18)"
                        }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-3 rounded-[20px] border text-left flex flex-col justify-between h-full min-h-[175px] transition-all duration-300 relative overflow-hidden group ${
                          selectedDish === idx 
                            ? 'border-copper bg-copper/[0.03] ring-1 ring-copper/30' 
                            : 'border-espresso/5 dark:border-white/5 bg-espresso/[0.01] hover:bg-espresso/[0.02]'
                        }`}
                      >
                        {/* Compact thumbnail placeholder image */}
                        <div className="w-full h-24 rounded-xl overflow-hidden mb-2.5 relative shadow-inner">
                          <img 
                            src={dishImg} 
                            alt={dish.name} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent opacity-80" />
                          <span className="absolute bottom-1.5 left-2 text-[10px] font-mono text-white/95 font-bold tracking-wider">
                            0{idx + 1}
                          </span>
                          <span className="absolute top-1.5 right-2 bg-copper text-[8px] font-bold text-white px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                            {dish.cuisine.split(" ").slice(-1)[0]}
                          </span>
                        </div>

                        <div>
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-copper/90 block mb-0.5">
                            {dish.cuisine.split(" ").slice(0, -1).join(" ")}
                          </span>
                          <span className="text-xs font-bold tracking-tight leading-tight block text-ellipsis overflow-hidden line-clamp-1">
                            {dish.name}
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-espresso/5 dark:border-white/5 w-full">
                          <span className="text-[9px] text-copper font-semibold">{"🌶️".repeat(spice)}</span>
                          <span className="text-[9px] font-medium font-mono text-espresso/40 dark:text-ivory/40 uppercase tracking-widest">
                            {dish.difficulty.split(" ")[0]}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col justify-between space-y-5"
              >
                {/* Header Row with Back Button and Quick Switch Carousel */}
                <div className="flex justify-between items-center gap-2 border-b border-espresso/5 dark:border-white/5 pb-3">
                  <motion.button
                    onClick={() => setIsWorkshopOpen(false)}
                    whileHover={{ x: -2 }}
                    className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-copper hover:text-bronze transition-colors py-1 px-2.5 rounded-lg bg-copper/5 border border-copper/10"
                  >
                    <ArrowLeft size={12} /> Lobby
                  </motion.button>

                  {/* Tiny Quick Switch Row */}
                  <div className="flex gap-1.5 items-center">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-espresso/40 dark:text-ivory/40 hidden sm:inline mr-1">
                      Quick Switch:
                    </span>
                    {dishes.map((d, idx) => {
                      const isSelected = selectedDish === idx;
                      return (
                        <button
                          key={idx}
                          onClick={() => {
                            if (isCooking) return;
                            setSelectedDish(idx);
                            setShowScorecard(false);
                            setBiteCount(0);
                          }}
                          disabled={isCooking}
                          className={`px-2 py-1 rounded-md text-[9px] font-mono font-bold uppercase tracking-wider transition-all duration-300 ${
                            isSelected 
                              ? 'bg-copper text-white shadow-md shadow-copper/10' 
                              : 'bg-espresso/5 hover:bg-espresso/10 dark:bg-white/5 dark:hover:bg-white/10 text-espresso/70 dark:text-ivory/70'
                          } ${isCooking ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          {d.name.split(" ").slice(-1)[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Split Workshop layout */}
                <div className="space-y-4">
                  {/* Dynamic Interactive Skillet Pan */}
                  <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-espresso/10 dark:border-white/10 bg-[#0c0a09] group shadow-inner">
                    {/* Floating Steam Particles */}
                    {(isCooking || (!isCooking && showScorecard && biteCount < 4)) && (
                      <div className="absolute inset-0 z-20 pointer-events-none flex justify-center items-end pb-10">
                        {/* Puffy realistic steam cloud overlays */}
                        {Array.from({ length: 6 }).map((_, i) => (
                          <motion.div
                            key={`puffy-steam-${i}`}
                            initial={{ y: 20, x: (i - 2.5) * 35, opacity: 0, scale: 0.7 }}
                            animate={{
                              y: -150,
                              x: (i - 2.5) * 35 + Math.sin(i * 1.5 + Date.now() / 600) * 40,
                              opacity: isCooking ? [0, 0.18, 0.12, 0] : [0, 0.12, 0.06, 0],
                              scale: [0.7, 1.3, 1.8, 2.2],
                            }}
                            transition={{
                              duration: 4.2 + i * 0.5,
                              repeat: Infinity,
                              ease: "easeOut",
                              delay: i * 0.5
                            }}
                            className="absolute bottom-12 w-20 h-20 rounded-full bg-radial from-white/20 via-white/5 to-transparent filter blur-xl"
                          />
                        ))}

                        {/* Rising wave steam lines */}
                        {Array.from({ length: 6 }).map((_, i) => (
                          <motion.div
                            key={`steam-line-${i}`}
                            initial={{ y: 15, x: (i - 2.5) * 30, opacity: 0, scale: 0.8 }}
                            animate={{
                              y: -160,
                              x: (i - 2.5) * 30 + Math.sin(i + Date.now() / 800) * 30,
                              opacity: isCooking ? [0, 0.35, 0.25, 0] : [0, 0.2, 0.1, 0],
                              scale: [0.8, 1.1, 1.4, 1.7]
                            }}
                            transition={{
                              duration: 3.2 + i * 0.4,
                              repeat: Infinity,
                              ease: "easeOut",
                              delay: i * 0.7
                            }}
                            className="absolute bottom-16"
                          >
                            <svg width="24" height="60" viewBox="0 0 24 60" fill="none" className="text-white/20 dark:text-white/10 stroke-current filter blur-[0.5px]">
                              <path d="M12,55 C16,45 8,35 12,25 C16,15 8,5 12,0" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {/* Realistic sizzling oil bubbles and popped flying spices */}
                    {isCooking && (
                      <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                        {/* Popping amber bubbles representing sizzling oil/spices */}
                        {Array.from({ length: 15 }).map((_, i) => {
                          const size = Math.random() * 8 + 4;
                          return (
                            <motion.div
                              key={`bubble-${i}`}
                              initial={{ 
                                x: `${Math.random() * 80 + 10}%`, 
                                y: `${Math.random() * 80 + 10}%`, 
                                scale: 0, 
                                opacity: 0 
                              }}
                              animate={{
                                scale: [0, 1.2, 0],
                                opacity: [0, 0.8, 0],
                              }}
                              transition={{
                                duration: 0.6 + Math.random() * 0.8,
                                repeat: Infinity,
                                delay: Math.random() * 2,
                                ease: "easeInOut"
                              }}
                              className="absolute bg-gradient-to-tr from-amber-500/70 to-yellow-300/40 rounded-full border border-white/20 filter blur-[0.2px]"
                              style={{ width: size, height: size }}
                            />
                          );
                        })}

                        {/* Flying spices and popped sparks from skillet */}
                        {Array.from({ length: 12 }).map((_, i) => {
                          const isSpice = i % 2 === 0;
                          const emoji = isSpice 
                            ? ["🌶️", "🧂", "🧄", "🌿", "🔥"][i % 5] 
                            : "🔸";
                          return (
                            <motion.span
                              key={`spark-${i}`}
                              initial={{ 
                                x: `${Math.random() * 60 + 20}%`, 
                                y: `${Math.random() * 50 + 30}%`, 
                                scale: 0.2, 
                                opacity: 0 
                              }}
                              animate={{
                                y: [`${Math.random() * 40 + 20}%`, `${Math.random() * 20 + 5}%`],
                                x: [`${Math.random() * 60 + 20}%`, `${Math.random() * 80}%`],
                                scale: [0.2, 1, 0.4],
                                opacity: [0, 1, 0],
                                rotate: [0, Math.random() * 360 - 180]
                              }}
                              transition={{
                                duration: 0.8 + Math.random() * 0.6,
                                repeat: Infinity,
                                delay: Math.random() * 1.5,
                                ease: "easeOut"
                              }}
                              className="absolute text-[11px] select-none pointer-events-none filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
                            >
                              {emoji}
                            </motion.span>
                          );
                        })}
                      </div>
                    )}

                    {/* Rain-down Toppings Sprinkled Particles */}
                    <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
                      <AnimatePresence>
                        {particles.map((p) => (
                          <motion.span
                            key={p.id}
                            initial={{ y: p.y, x: `${p.x}%`, opacity: 1, rotate: p.rotate, scale: 0 }}
                            animate={{ 
                              y: "120%", 
                              rotate: p.rotate + 360, 
                              scale: p.scale, 
                              opacity: [1, 1, 0.8, 0] 
                            }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.5, ease: "easeIn" }}
                            className="absolute text-2xl filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                          >
                            {p.emoji}
                          </motion.span>
                        ))}
                      </AnimatePresence>
                    </div>

                    {/* Sizzle Skillet Fire Glow Underlays */}
                    {isCooking && (
                      <div className="absolute inset-0 bg-gradient-to-t from-red-600/15 via-orange-500/5 to-transparent z-10 animate-pulse pointer-events-none" />
                    )}

                    {/* Circular Cast-Iron Pan Frame Decor */}
                    <div className="absolute inset-4 rounded-full border border-white/5 pointer-events-none z-10 mix-blend-overlay flex items-center justify-center">
                      <div className="w-[95%] h-[95%] rounded-full border border-white/[0.03]" />
                    </div>

                    {/* Plate Display */}
                    <div className="w-full h-full relative">
                      {biteCount >= 4 ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1c1917] p-6 text-center z-10 animate-fade-in">
                          <motion.span 
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="text-5xl mb-3"
                          >
                            🏆
                          </motion.span>
                          <h4 className="text-base font-bold text-copper font-display uppercase tracking-widest">Clean Plate Club!</h4>
                          <p className="text-xs text-ivory/70 max-w-xs mt-1">
                            You completely devoured the {dishes[selectedDish].name}. Lick-the-plate delicious!
                          </p>
                          <button 
                            onClick={() => setBiteCount(0)} 
                            className="mt-4 px-3 py-1.5 bg-copper/20 hover:bg-copper/30 text-copper text-[10px] font-mono font-bold uppercase tracking-wider rounded-lg border border-copper/30 transition-all duration-300"
                          >
                            Serve Another Portion 🔄
                          </button>
                        </div>
                      ) : (
                        <motion.div
                          key={biteCount}
                          initial={{ scale: 1 }}
                          animate={biteCount > 0 ? {
                            scale: [1, 1.05, 0.98, 1.01, 1],
                            rotate: [0, -2, 2, -1, 0],
                            x: [0, -5, 5, -2, 0],
                            y: [0, 3, -3, 1, 0]
                          } : {}}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className="w-full h-full"
                        >
                          <img 
                            src={DEFAULT_DISH_IMAGES[selectedDish]} 
                            alt={dishes[selectedDish].name} 
                            className={`w-full h-full object-cover transition-all duration-300 ${isCooking ? 'animate-shake select-none pointer-events-none brightness-110 contrast-105' : ''}`}
                            style={{ 
                              clipPath: biteCount === 1 ? 'polygon(0% 0%, 78% 0%, 75% 6%, 71% 15%, 72% 26%, 76% 35%, 83% 40%, 91% 41%, 99% 36%, 100% 32%, 100% 100%, 0% 100%)' :
                                          biteCount === 2 ? 'polygon(0% 0%, 52% 0%, 48% 8%, 43% 18%, 41% 32%, 45% 44%, 52% 52%, 63% 55%, 75% 52%, 84% 43%, 86% 55%, 100% 60%, 100% 100%, 0% 100%)' :
                                          biteCount === 3 ? 'polygon(0% 0%, 22% 0%, 19% 10%, 14% 24%, 11% 42%, 16% 56%, 24% 68%, 36% 73%, 50% 74%, 62% 69%, 69% 55%, 65% 68%, 100% 75%, 100% 100%, 0% 100%)' : 'none'
                            }}
                            referrerPolicy="no-referrer"
                          />
                        </motion.div>
                      )}

                      {/* Artistic Bite Pinch Overlay (No teeth, premium culinary aesthetic) */}
                      <AnimatePresence>
                        {isChomping && (
                          <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none overflow-hidden"
                          >
                            {/* Outer Vignette Flash */}
                            <motion.div 
                              initial={{ opacity: 0.8 }}
                              animate={{ opacity: 0 }}
                              transition={{ duration: 0.35 }}
                              className="absolute inset-0 bg-radial from-transparent via-copper/15 to-espresso/50"
                            />

                            {/* Upper Gold Brush Arc */}
                            <motion.div
                              initial={{ y: -150, opacity: 0, scaleY: 0.5 }}
                              animate={{ y: -15, opacity: 1, scaleY: 1 }}
                              exit={{ y: -150, opacity: 0 }}
                              transition={{ duration: 0.22, ease: "backOut" }}
                              className="absolute w-64 h-32 border-b-4 border-copper/85 rounded-b-full filter blur-[1px] shadow-[0_10px_20px_rgba(184,115,51,0.25)]"
                            />

                            {/* Lower Gold Brush Arc */}
                            <motion.div
                              initial={{ y: 150, opacity: 0, scaleY: 0.5 }}
                              animate={{ y: 15, opacity: 1, scaleY: 1 }}
                              exit={{ y: 150, opacity: 0 }}
                              transition={{ duration: 0.22, ease: "backOut" }}
                              className="absolute w-64 h-32 border-t-4 border-copper/85 rounded-t-full filter blur-[1px] shadow-[0_-10px_20px_rgba(184,115,51,0.25)]"
                            />

                            {/* Center Golden Pinch Ring & Spark */}
                            <motion.div
                              initial={{ scale: 2.2, opacity: 0 }}
                              animate={{ scale: [2.2, 0.2, 1.4], opacity: [0, 1, 0] }}
                              transition={{ duration: 0.35, ease: "easeInOut" }}
                              className="absolute w-24 h-24 rounded-full border-2 border-copper bg-copper/10 filter blur-[0.5px]"
                            />

                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: [0, 1.8, 0], opacity: [0, 1, 0] }}
                              transition={{ duration: 0.35, delay: 0.1 }}
                              className="absolute w-12 h-12 rounded-full bg-white filter blur-[2px]"
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Bite crumb particles burst */}
                      <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                        <AnimatePresence>
                          {biteParticles.map((bp) => (
                            <motion.span
                              key={bp.id}
                              initial={{ left: `${bp.x}%`, top: `${bp.y}%`, scale: 0.1, opacity: 1 }}
                              animate={{ 
                                left: `${bp.x + bp.vx}%`, 
                                top: `${bp.y + bp.vy}%`, 
                                scale: [1, 1.4, 0.4],
                                rotate: [0, Math.random() * 720 - 360],
                                opacity: [1, 1, 0]
                              }}
                              transition={{ duration: 0.7, ease: "easeOut" }}
                              className="absolute text-2xl pointer-events-none select-none filter drop-shadow-[0_3px_5px_rgba(0,0,0,0.5)]"
                            >
                              {bp.emoji}
                            </motion.span>
                          ))}
                        </AnimatePresence>
                      </div>

                      {/* Display Sprinkled Badges Overlay */}
                      {!showScorecard && !isCooking && biteCount < 4 && (garnishOptions[selectedDish] || []).length > 0 && (
                        <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1 max-w-[80%]">
                          {(garnishOptions[selectedDish] || []).map((topping) => (
                            <span key={topping} className="text-[9px] font-bold bg-[#1c1917]/90 text-copper border border-copper/20 px-2 py-0.5 rounded-full backdrop-blur-sm shadow-md animate-bounce-slow">
                              +{topping.split(" ").slice(-1)[0]}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Dish Details Station Panel */}
                    <div className="p-3 rounded-xl bg-copper/5 border border-copper/15 relative overflow-hidden flex flex-col justify-between h-full">
                      {/* Background faint grid for workshop feel */}
                      <div className="absolute inset-0 opacity-[0.03] bg-grid-pattern pointer-events-none" />
                      
                      <div className="relative z-10 flex flex-col justify-between h-full">
                        <div>
                          <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                            <div>
                              <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-copper block">
                                {dishes[selectedDish].cuisine}
                              </span>
                              <h4 className="text-base font-bold font-display tracking-tight text-espresso dark:text-ivory">
                                {dishes[selectedDish].name}
                              </h4>
                            </div>

                            <div className="flex gap-2 text-[9px] font-mono font-semibold">
                              <span className="bg-espresso/5 dark:bg-white/5 border border-espresso/10 dark:border-white/10 px-1.5 py-0.5 rounded-md">
                                Diff: <span className="text-copper">{dishes[selectedDish].difficulty.split(" ")[0]}</span>
                              </span>
                              <span className="bg-espresso/5 dark:bg-white/5 border border-espresso/10 dark:border-white/10 px-1.5 py-0.5 rounded-md">
                                Heat: <span className="text-red-500">{"🌶️".repeat(spiceLevels[selectedDish])}</span>
                              </span>
                            </div>
                          </div>

                          <p className={`text-[11px] ${currentThemeSubtext} leading-relaxed italic pl-1.5 border-l border-copper/30`}>
                            "{dishes[selectedDish].desc}"
                          </p>
                        </div>
                        
                        <div className="mt-3 text-[9px] font-mono font-semibold text-espresso/40 dark:text-ivory/40 uppercase tracking-widest text-right">
                          Active Station
                        </div>
                      </div>
                    </div>

                    {/* Right side: Controls OR Evaluation Scorecard Overlay */}
                    <div className="w-full">
                      {/* Interactive Dashboard Controls */}
                      {!showScorecard && (
                        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 h-full">
                          {/* Stove Flame Dial */}
                          <div className={`p-3 rounded-xl border border-espresso/5 dark:border-white/5 ${currentThemePlaceholder} flex flex-col justify-between h-full`}>
                            <div>
                              <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center gap-1">
                                  <Flame size={12} className="text-copper animate-pulse" />
                                  <span className="text-[10px] font-bold uppercase tracking-wide text-copper">Heat Level</span>
                                </div>
                                <span className="text-[9px] font-mono font-bold bg-copper/15 text-copper px-1 py-0.5 rounded">
                                  {spiceLevels[selectedDish]}/5
                                </span>
                              </div>
                              
                              <div className="flex gap-0.5 mb-1.5">
                                {[1, 2, 3, 4, 5].map((lvl) => {
                                  const isSelected = spiceLevels[selectedDish] >= lvl;
                                  return (
                                    <button
                                      key={lvl}
                                      onClick={() => handleSpiceChange(lvl)}
                                      disabled={isCooking}
                                      className={`flex-1 py-0.5 rounded-md border text-[9px] transition-all duration-200 ${isCooking ? 'opacity-50 cursor-not-allowed' : ''} ${isSelected ? 'bg-copper/20 border-copper text-copper font-bold' : 'border-espresso/10 dark:border-white/10 hover:border-copper/30'}`}
                                    >
                                      🌶️
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Stove Heat Visualizer */}
                            <div className="flex items-center justify-between mt-1 h-5 px-1 border-t border-espresso/5 dark:border-white/5 pt-1">
                              <span className="text-[9px] font-semibold italic text-copper truncate max-w-[55px]">
                                {getSpiceLabel(spiceLevels[selectedDish]).split(" ").slice(0, -1).join(" ")}
                              </span>
                              <div className="flex gap-0.5 items-end h-full">
                                {Array.from({ length: Math.min(6, spiceLevels[selectedDish] + 1) }).map((_, i) => (
                                  <motion.div
                                    key={i}
                                    animate={{ 
                                      height: [6, 6 + (spiceLevels[selectedDish] * 2), 6],
                                      backgroundColor: spiceLevels[selectedDish] === 5 ? ["#ef4444", "#f97316", "#ef4444"] :
                                                       spiceLevels[selectedDish] === 4 ? ["#f97316", "#eab308", "#f97316"] :
                                                       spiceLevels[selectedDish] === 1 ? ["#06b6d4", "#22d3ee", "#06b6d4"] : ["#f97316", "#f97316"]
                                    }}
                                    transition={{ 
                                      duration: 0.3 + (i * 0.1), 
                                      repeat: Infinity, 
                                      ease: "easeInOut" 
                                    }}
                                    className="w-0.5 rounded-t-full"
                                    style={{ height: 6 }}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Garnish Sprinkler Station */}
                          <div className={`p-3 rounded-xl border border-espresso/5 dark:border-white/5 ${currentThemePlaceholder} flex flex-col justify-between h-full`}>
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wide text-copper block mb-1.5">🍽️ Sprinkler</span>
                              <div className="flex flex-wrap gap-1">
                                {dishGarnishLists[selectedDish].map((garnish) => {
                                  const isSelected = (garnishOptions[selectedDish] || []).includes(garnish);
                                  return (
                                    <button
                                      key={garnish}
                                      onClick={() => toggleGarnish(garnish)}
                                      disabled={isCooking}
                                      className={`px-1.5 py-0.5 rounded-full border text-[8.5px] font-semibold transition-all duration-300 ${isCooking ? 'opacity-50 cursor-not-allowed' : ''} ${isSelected ? 'bg-copper border-copper text-white font-bold shadow-sm' : 'border-espresso/5 dark:border-white/10 hover:border-copper/30 text-espresso/80 dark:text-ivory/80 bg-espresso/[0.01] dark:bg-white/[0.01]'}`}
                                    >
                                      {garnish}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                            <p className="text-[8px] font-mono italic text-espresso/40 dark:text-white/40 mt-1 text-right">
                              Tap to sprinkle toppings!
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Evaluation Scorecard Overlay */}
                      {showScorecard && scorecardData && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="p-3 rounded-xl bg-espresso text-ivory border border-white/10 space-y-2 shadow-xl relative z-10 font-sans h-full flex flex-col justify-between"
                        >
                          <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
                            <div>
                              <span className="text-[8px] uppercase font-bold tracking-widest text-copper block font-mono">Gourmet Evaluation</span>
                              <h4 className="text-[11px] font-bold font-display text-copper leading-tight">{scorecardData.title}</h4>
                            </div>
                            <div className="flex gap-0.5 text-yellow-400 text-[10px]">
                              {"★".repeat(scorecardData.stars)}
                              {"☆".repeat(3 - scorecardData.stars)}
                            </div>
                          </div>

                          <p className="text-[10.5px] leading-relaxed text-ivory/80 italic line-clamp-3">
                            "{scorecardData.description}"
                          </p>

                          <div className="flex items-center gap-1.5 py-0.5 text-[9px] border-t border-white/5 pt-1">
                            <span className="font-bold text-white/50 uppercase tracking-wider text-[8px] font-mono">Toppings:</span>
                            <div className="flex flex-wrap gap-1 max-h-[32px] overflow-y-auto">
                              {(garnishOptions[selectedDish] || []).length > 0 ? (
                                (garnishOptions[selectedDish] || []).map(g => (
                                  <span key={g} className="text-[8px] bg-white/10 text-white font-medium px-1.5 py-0.2 rounded-full">
                                    {g.split(" ").slice(-1)[0]}
                                  </span>
                                ))
                              ) : (
                                <span className="text-[8px] text-white/40 italic">None (naked)</span>
                              )}
                            </div>
                          </div>

                          <div className="flex gap-1.5 pt-1.5 border-t border-white/10">
                            <button
                              onClick={() => {
                                if (biteCount < 4) {
                                  // Play synthesized culinary bite/crunch sound
                                  audioSynth.playCrunch();
                                  const nextBite = biteCount + 1;
                                  setBiteCount(nextBite);

                                  // Trigger the animated chomping jaws overlay
                                  setIsChomping(true);
                                  setTimeout(() => setIsChomping(false), 350);

                                  // Customize flying crumb emojis based on the cooked dish
                                  const dishEmojis = 
                                    selectedDish === 0 ? ["🥦", "🌶️", "🧄", "🔥", "🔸", "✨"] :
                                    selectedDish === 1 ? ["🐟", "🍋", "🌶️", "🌿", "🔸", "✨"] :
                                    selectedDish === 2 ? ["🧀", "🫑", "🌿", "🌶️", "🔸", "✨"] :
                                    ["🍗", "🌶️", "🧅", "🍃", "🔸", "✨"];

                                  // Set the mouth bite coordinate point
                                  const sourceX = biteCount === 0 ? 82 : biteCount === 1 ? 65 : 45;
                                  const sourceY = biteCount === 0 ? 30 : biteCount === 1 ? 48 : 65;

                                  // Generate 18 crumb explosion particles with randomized trajectories
                                  const newCrumbs = Array.from({ length: 18 }).map((_, i) => {
                                    const angle = (Math.random() * 360) * (Math.PI / 180);
                                    const speed = Math.random() * 18 + 8;
                                    return {
                                      id: Date.now() + i + Math.random(),
                                      emoji: dishEmojis[i % dishEmojis.length],
                                      x: sourceX,
                                      y: sourceY,
                                      vx: Math.cos(angle) * speed,
                                      vy: Math.sin(angle) * speed - 6, // vertical launch bias
                                    };
                                  });

                                  setBiteParticles(prev => [...prev, ...newCrumbs]);
                                  
                                  // Clean up the memory once particle finish their fadeout
                                  setTimeout(() => {
                                    setBiteParticles(prev => prev.filter(p => !newCrumbs.find(nc => nc.id === p.id)));
                                  }, 800);
                                }
                              }}
                              disabled={biteCount >= 4}
                              className="flex-1 py-1.5 bg-copper text-espresso hover:bg-copper/90 disabled:bg-white/10 disabled:text-white/40 rounded-lg text-[9.5px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1"
                            >
                              😋 Bite! {biteCount > 0 && `(${biteCount}/4)`}
                            </button>
                            <button
                              onClick={() => {
                                setShowScorecard(false);
                                setBiteCount(0);
                              }}
                              className="px-2.5 py-1.5 bg-white/10 hover:bg-white/15 rounded-lg text-[9.5px] font-bold uppercase tracking-wider transition-colors"
                            >
                              Reset
                            </button>
                          </div>

                          {biteCount > 0 && (
                            <motion.p 
                              key={biteCount}
                              initial={{ opacity: 0, y: 3 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-[8.5px] text-center font-semibold text-copper italic leading-none mt-1"
                            >
                              {biteCount === 1 ? "Crunch! Exquisite spice!" :
                               biteCount === 2 ? "Sizzling caramelized magic!" :
                               biteCount === 3 ? "Pure Michelin standard!" : 
                               "Clean plate club!"}
                            </motion.p>
                          )}
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Sizzle Simulator Active Progress */}
                  <div className="pt-2">
                    {isCooking ? (
                      <div className="p-4 bg-espresso text-ivory border border-white/10 rounded-xl space-y-3 font-mono">
                        <div className="flex justify-between items-center text-xs text-copper font-bold">
                          <span className="animate-pulse flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
                            🍳 COOKING SIMULATOR ACTIVE
                          </span>
                          <span>{cookingProgress}%</span>
                        </div>
                        {/* Animated Progress Bar */}
                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${cookingProgress}%` }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            className="h-full bg-copper animate-pulse"
                          />
                        </div>
                        <div className="text-[11px] leading-relaxed text-ivory/90 h-10 flex items-center italic">
                          {cookingStage}
                        </div>
                      </div>
                    ) : (
                      !showScorecard && (
                        <button
                          onClick={startCooking}
                          className="w-full py-4 bg-espresso hover:bg-copper hover:text-white dark:bg-espresso border border-white/5 dark:hover:bg-copper text-ivory rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(212,117,65,0.25)]"
                        >
                          <Flame size={16} /> Sizzle & Cook it! 🍳
                        </button>
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* CARD 2: 🏏 A Cricket Fan */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className={`p-8 md:p-10 rounded-[24px] ${currentThemeCard} transition-all duration-300 flex flex-col h-full`}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-copper">Sports & Strategy</span>
                <h3 className="text-2xl md:text-3xl font-display font-bold mt-1">🏏 A Cricket Fan</h3>
              </div>
              <div className="p-3 rounded-xl bg-copper/10 text-copper">
                <Trophy size={20} />
              </div>
            </div>
            
            <p className={`text-sm ${currentThemeSubtext} leading-relaxed mb-8`}>
              A lifelong cricket enthusiast who rarely misses a big game. Cricket has taught me teamwork, resilience, strategy, and performing under pressure.
            </p>

            {/* Stadium Image with Integrated Scorecard Layout */}
            <div className="mt-auto space-y-4 w-full">
              {/* Container of Stadium Image - Kept LARGER */}
              <div className="relative h-[480px] w-full rounded-2xl border border-espresso/15 dark:border-white/15 overflow-hidden group shadow-lg flex flex-col justify-end">
                <img 
                  src={cricketStadiumImg} 
                  alt="Lakshman Adhikari at Cricket Stadium" 
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Subtle dark gradient overlay to guarantee scorecard contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40 z-0 pointer-events-none" />

                {/* Celebration Animation Overlay when Match is Won! */}
                <AnimatePresence>
                  {cricketState.runsNeeded === 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-br from-amber-500/40 via-yellow-600/20 to-amber-950/80 z-20 flex flex-col items-center justify-center p-6 text-center pointer-events-none overflow-hidden border-4 border-amber-400/80 rounded-2xl shadow-[inset_0_0_50px_rgba(251,191,36,0.5)]"
                    >
                      {/* Radial glow background effect */}
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.3)_0%,transparent_70%)] animate-pulse" />

                      {/* Flying celebration particles */}
                      {Array.from({ length: 32 }).map((_, i) => {
                        const randomX = (i * 7) % 100;
                        const randomDelay = (i * 0.1) % 2.5;
                        const scale = 0.4 + ((i * 3) % 8) / 10;
                        const emojis = ["🎉", "🏆", "✨", "💥", "⭐", "🏏", "🥇", "🍻"];
                        const emoji = emojis[i % emojis.length];
                        return (
                          <motion.span
                            key={i}
                            initial={{ y: 500, x: `${randomX}%`, scale: 0.2, opacity: 0 }}
                            animate={{ 
                              y: -60, 
                              opacity: [0, 1, 1, 0],
                              scale: [scale * 0.5, scale * 1.5, scale, scale * 0.3],
                              rotate: [0, i % 2 === 0 ? 360 : -360]
                            }}
                            transition={{ 
                              duration: 3.2, 
                              repeat: Infinity, 
                              delay: randomDelay,
                              ease: "easeOut"
                            }}
                            className="absolute text-2xl select-none pointer-events-none"
                            style={{ left: `${randomX}%` }}
                          >
                            {emoji}
                          </motion.span>
                        );
                      })}

                      {/* Golden Champion Trophy Visual with radial pulse waves */}
                      <div className="relative mb-4">
                        <motion.div
                          animate={{
                            scale: [1, 1.4, 1],
                            opacity: [0.3, 0.8, 0.3],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="absolute -inset-6 rounded-full bg-amber-400/20 blur-xl"
                        />
                        <motion.div
                          initial={{ scale: 0, rotate: -45 }}
                          animate={{ 
                            scale: [1, 1.2, 1],
                            rotate: [0, -5, 5, 0],
                            y: [0, -12, 0]
                          }}
                          transition={{ 
                            scale: { duration: 0.6, ease: "easeOut" },
                            rotate: { repeat: Infinity, duration: 3, ease: "easeInOut" },
                            y: { repeat: Infinity, duration: 1.8, ease: "easeInOut" }
                          }}
                          className="text-8xl filter drop-shadow-[0_12px_24px_rgba(251,191,36,0.85)] relative z-10"
                        >
                          🏆
                        </motion.div>
                      </div>

                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, type: "spring" }}
                        className="relative z-10 space-y-2"
                      >
                        <motion.h4
                          animate={{ 
                            color: ["#fcd34d", "#fbbf24", "#f59e0b", "#fbbf24", "#fcd34d"],
                            textShadow: [
                              "0 0 10px rgba(251,191,36,0.6)",
                              "0 0 20px rgba(251,191,36,0.8)",
                              "0 0 10px rgba(251,191,36,0.6)"
                            ]
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-3xl md:text-5xl font-display font-black tracking-widest uppercase"
                        >
                          🏆 VICTORY! 🏆
                        </motion.h4>
                        <p className="text-sm font-bold font-display text-white tracking-wide drop-shadow-md">
                          CHAMPION LAKSHMAN ADHIKARI
                        </p>
                        <motion.p
                          initial={{ y: 15, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="text-xs font-semibold font-mono text-amber-300 max-w-xs mx-auto mt-2 bg-black/75 backdrop-blur-md px-4 py-2 rounded-full border border-amber-500/40 shadow-xl"
                        >
                          Hit the winning runs! 🎉🏏
                        </motion.p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Celebration Animation Overlay when Match is Lost! */}
                <AnimatePresence>
                  {cricketState.ballsRemaining === 0 && cricketState.runsNeeded > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/60 z-20 flex flex-col items-center justify-center p-6 text-center pointer-events-none"
                    >
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        className="text-6xl mb-3"
                      >
                        💔
                      </motion.div>
                      <h4 className="text-xl font-display font-bold text-red-400">Thrilling Finish!</h4>
                      <p className="text-xs text-white/75 max-w-xs mt-1">So close! We will get them next time.</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Stadium View watermark */}
                <span className="absolute top-4 left-4 text-white/70 text-[10px] font-mono uppercase tracking-widest backdrop-blur-md bg-black/40 px-3 py-1.5 rounded-full border border-white/10 z-10 pointer-events-none">
                  🏟️ Stadium Screen
                </span>

                {/* Scoreboard Card (Floating inside the image) */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute bottom-4 right-4 left-4 md:left-auto md:top-4 md:bottom-4 w-auto md:w-60 bg-transparent backdrop-blur-[1px] p-4 rounded-xl border border-white/10 flex flex-col justify-between text-ivory z-10"
                >
                  <div>
                    <div className="flex justify-between items-center border-b border-white/10 pb-2.5 mb-3">
                      <span className="text-[9px] uppercase font-bold tracking-widest text-copper font-mono">MATCH DECIDER</span>
                      <div className="flex gap-1 flex-wrap justify-end">
                        {cricketState.scoreHistory.map((score, i) => (
                          <span key={i} className="text-[9px] bg-white/20 px-1.5 py-0.5 rounded font-mono font-bold text-copper border border-white/5">{score}</span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center bg-white/[0.04] p-2 rounded-lg border border-white/[0.05]">
                        <span className="text-[10px] text-white/50 uppercase tracking-wider font-mono">Runs Needed</span>
                        <span className="text-lg font-mono font-bold text-copper">{cricketState.runsNeeded}</span>
                      </div>
                      <div className="flex justify-between items-center bg-white/[0.04] p-2 rounded-lg border border-white/[0.05]">
                        <span className="text-[10px] text-white/50 uppercase tracking-wider font-mono">Balls Left</span>
                        <span className="text-lg font-mono font-bold">{cricketState.ballsRemaining}</span>
                      </div>
                      <div className="flex justify-between items-center bg-white/[0.04] p-2 rounded-lg border border-white/[0.05]">
                        <span className="text-[10px] text-white/50 uppercase tracking-wider font-mono">Batsman</span>
                        <span className="text-xs font-semibold font-display text-white/95">L. Adhikari 88*</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-white/10">
                    <p className="text-[10.5px] text-ivory/90 italic text-center leading-relaxed">
                      {cricketState.resultMessage}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Action Button to Simulation */}
              <button
                onClick={simulateBall}
                className="w-full py-4 bg-espresso hover:bg-copper text-ivory rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border border-white/5 hover:shadow-lg"
              >
                {cricketState.ballsRemaining <= 0 || cricketState.runsNeeded <= 0 ? "Reset Match Simulator" : "Simulate Next Ball"}
              </button>
            </div>
          </motion.div>

          {/* CARD 3: 🦅 THE WILD SIDE */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width - 0.5;
              const y = (e.clientY - rect.top) / rect.height - 0.5;
              setEagleMouseCoords({ x, y });
            }}
            onMouseLeave={() => {
              setEagleMouseCoords({ x: 0, y: 0 });
            }}
            className={`p-8 md:p-10 rounded-[24px] ${currentThemeCard} transition-all duration-300 flex flex-col h-full relative overflow-hidden group border border-espresso/10 dark:border-white/10`}
          >
            {/* Hero Image / Rehabilitation Simulator at the top */}
            <div className="relative h-[600px] w-full rounded-2xl overflow-hidden mb-6 bg-espresso/5 dark:bg-white/5 border border-espresso/5 dark:border-white/5 shadow-md flex flex-col justify-between">
              {/* Background Image that slowly fades in and becomes clearer as the rescue succeeds */}
              {!eagleImageError && (
                <div className="absolute inset-0 transition-all duration-1000 overflow-hidden pointer-events-none">
                  <img 
                    src={beyondResumeImages.wildSide} 
                    alt="Caring for an injured eagle background" 
                    onError={() => setEagleImageError(true)}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 scale-105"
                    style={{
                      opacity: 
                        eagleCareStage === 0 ? 0.22 :
                        eagleCareStage === 1 ? 0.48 :
                        eagleCareStage === 2 ? 0.72 + (eagleFlaps * 0.14) :
                        1.0,
                      filter: 
                        eagleCareStage === 0 ? "grayscale(70%) blur(4px) brightness(0.5)" :
                        eagleCareStage === 1 ? "grayscale(35%) blur(2px) brightness(0.65)" :
                        eagleCareStage === 2 ? "grayscale(10%) blur(1px) brightness(0.8)" :
                        "none"
                    }}
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              <AnimatePresence mode="wait">
                {eagleCareStage === 0 && (
                  <motion.div 
                    key="stage0"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    className="absolute inset-0 bg-gradient-to-br from-[#1a2f1c]/75 via-[#0c160e]/85 to-[#0c160e]/95 backdrop-blur-[1px] flex flex-col justify-between p-6 text-center"
                  >
                    <div className="mt-8">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-green-400 bg-green-950/60 px-3 py-1 rounded-full border border-green-800">
                        🌲 Deep Wildwood Pine Forest
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center my-auto space-y-4">
                      <motion.div 
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                        className="text-7xl relative"
                      >
                        🦅
                        <span className="absolute -top-2 -right-2 text-2xl animate-pulse">🤕</span>
                      </motion.div>
                      <h4 className="text-lg font-bold font-display text-white">Injured Eagle Spotted</h4>
                      <p className="text-xs text-white/70 max-w-xs leading-relaxed mx-auto">
                        A beautiful wild eagle is grounded under the heavy pine canopy with an injured wing. It needs immediate rescue.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setEagleCareStage(1);
                        setEagleFeedback("You safely brought the eagle back to your cozy workspace clinic! Next, let's treat its wing.");
                      }}
                      className="w-full py-4 bg-copper hover:bg-copper/90 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-copper/25 relative z-10"
                    >
                      Gently Rescue & Treat Wing 🩹
                    </button>
                  </motion.div>
                )}

                {eagleCareStage === 1 && (
                  <motion.div 
                    key="stage1"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    className="absolute inset-0 bg-gradient-to-br from-[#2b221a]/65 via-[#14100c]/80 to-[#14100c]/90 backdrop-blur-[1px] flex flex-col justify-between p-6 text-center"
                  >
                    <div className="mt-8">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-950/60 px-3 py-1 rounded-full border border-amber-800 animate-pulse">
                        🩺 Care Clinic & Feeding Station
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center my-auto space-y-4">
                      <div className="relative">
                        <span className="text-7xl block">🦅</span>
                        <motion.span 
                          animate={{ rotate: [0, 15, -15, 0] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="absolute -top-3 -right-3 text-3xl"
                        >
                          🩹
                        </motion.span>
                      </div>
                      <h4 className="text-lg font-bold font-display text-white">First-Aid & Nourishment</h4>
                      <p className="text-xs text-white/70 max-w-xs leading-relaxed mx-auto">
                        Bandage the eagle's wing and feed it fresh nourishment under a cozy infrared lamp to restore its stamina.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setEagleCareStage(2);
                        setEagleFeedback("Wound bandaged and fresh feed devoured! The eagle is chirping with joyful energy. Time to train its wings!");
                      }}
                      className="w-full py-4 bg-copper hover:bg-copper/90 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-copper/25 relative z-10"
                    >
                      Apply Bandage & Feed Nourishment 🍖
                    </button>
                  </motion.div>
                )}

                {eagleCareStage === 2 && (
                  <motion.div 
                    key="stage2"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    className="absolute inset-0 bg-gradient-to-br from-[#301c2c]/55 via-[#120a11]/75 to-[#120a11]/85 backdrop-blur-[1.5px] flex flex-col justify-between p-6 text-center"
                  >
                    <div className="mt-8">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-pink-400 bg-pink-950/60 px-3 py-1 rounded-full border border-pink-800">
                        🪶 Build Wing Strength & Stamina
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center my-auto space-y-4">
                      <motion.div 
                        animate={{ 
                          scale: [1, 1.1, 1],
                          rotate: [-5, 5, -5]
                        }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        className="text-7xl relative"
                      >
                        🦅
                        <span className="absolute -top-2 -left-2 text-2xl">💪</span>
                      </motion.div>
                      <h4 className="text-lg font-bold font-display text-white">Stretching its Wings</h4>
                      <p className="text-xs text-white/70 max-w-xs leading-relaxed mx-auto">
                        Give the eagle encouragement to flap its magnificent wings twice to prepare for full flight!
                      </p>
                      <div className="w-full max-w-xs bg-white/10 rounded-full h-2.5 overflow-hidden mx-auto">
                        <motion.div 
                          className="h-full bg-pink-500"
                          animate={{ width: `${(eagleFlaps / 2) * 100}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                      <span className="text-xs font-mono font-bold text-pink-400">Wing Strength: {eagleFlaps * 50}%</span>
                    </div>
                    <button
                      onClick={() => {
                        const nextFlaps = eagleFlaps + 1;
                        if (nextFlaps >= 2) {
                          setEagleCareStage(3);
                          setEagleFlaps(0);
                          setEagleFeedback("Watching the eagle regain its full strength and take flight again remains one of the most memorable and beautiful experiences of my life!");
                        } else {
                          setEagleFlaps(nextFlaps);
                        }
                      }}
                      className="w-full py-4 bg-pink-600 hover:bg-pink-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-pink-500/20 relative z-10"
                    >
                      Flap Wings! ({eagleFlaps}/2) 🪶
                    </button>
                  </motion.div>
                )}

                {eagleCareStage === 3 && (
                  <motion.div 
                    key="stage3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 flex flex-col justify-between"
                  >
                    {!eagleImageError ? (
                      <motion.img 
                        src={beyondResumeImages.wildSide} 
                        alt="Caring for an injured eagle" 
                        onError={() => setEagleImageError(true)}
                        animate={{
                          x: eagleMouseCoords.x * 15,
                          y: eagleMouseCoords.y * 15,
                        }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        className="absolute inset-0 w-full h-full object-cover scale-110 pointer-events-none"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-espresso/5 dark:bg-white/5 absolute inset-0">
                        <span className="text-4xl mb-2">🦅</span>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-copper">Add Image</span>
                        <p className="text-[10px] text-espresso/40 dark:text-ivory/40 mt-1">Place eagle.jpg in public/images/beyond-the-resume/</p>
                      </div>
                    )}
                    {/* Subtle Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent opacity-80 pointer-events-none z-10" />

                    {/* Fun overlay details when revealed */}
                    <div className="relative z-20 m-4 flex justify-between items-start pointer-events-none">
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-lg">
                        💚 fully recovered
                      </span>
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-copper text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-lg">
                        🏆 wildlife hero
                      </span>
                    </div>

                    <div className="relative z-20 p-4 mt-auto flex justify-between items-center bg-espresso/40 backdrop-blur-md rounded-xl m-4 border border-white/10">
                      <div className="text-left">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-copper block mb-0.5 font-mono">Surprise Element</span>
                        <span className="text-xs font-bold text-white font-display">The Rehabilitated Eagle</span>
                      </div>
                      <button
                        onClick={() => {
                          setEagleCareStage(0);
                          setEagleFeedback("An injured eagle is spotted in the forest canopy. Can you rescue and nurse it back to health?");
                        }}
                        className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors pointer-events-auto"
                      >
                        🔄 Replay care
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Storytelling Content below the image */}
            <div className="space-y-4 flex-grow flex flex-col">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-copper block mb-1">
                  A Story Beyond Work
                </span>
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl md:text-3xl font-display font-bold">🦅 The Wild Side</h3>
                  <div className="p-2.5 rounded-xl bg-copper/10 text-copper flex-shrink-0">
                    <Heart size={18} />
                  </div>
                </div>
              </div>

              <div className="space-y-3 flex-grow">
                <h4 className="text-lg font-bold font-display tracking-tight text-espresso dark:text-ivory leading-snug">
                  A chance encounter that became an unforgettable experience.
                </h4>

                <p className={`text-sm ${currentThemeSubtext} leading-relaxed text-justify`}>
                  Not every week includes caring for an injured eagle - but one did. After finding it injured, I cared for it for a week until it recovered enough to return to the wild. Watching it regain its strength and take flight again remains one of the most memorable experiences of my life.
                </p>
              </div>

              {/* Badges */}
              <div className="pt-4 border-t border-espresso/5 dark:border-white/5 flex flex-wrap gap-2 mt-auto">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 border rounded-full text-xs font-semibold transition-all duration-300 shadow-sm cursor-default ${eagleCareStage >= 1 ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-espresso/5 border-espresso/10 text-espresso/40 dark:text-white/40'}`}>
                  {eagleCareStage >= 1 ? "✅" : "🩹"} Rescued
                </span>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 border rounded-full text-xs font-semibold transition-all duration-300 shadow-sm cursor-default ${eagleCareStage >= 2 ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-espresso/5 border-espresso/10 text-espresso/40 dark:text-white/40'}`}>
                  {eagleCareStage >= 2 ? "✅" : "❤️"} Cared For
                </span>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 border rounded-full text-xs font-semibold transition-all duration-300 shadow-sm cursor-default ${eagleCareStage >= 3 ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-espresso/5 border-espresso/10 text-espresso/40 dark:text-white/40'}`}>
                  {eagleCareStage >= 3 ? "✅" : "🕊️"} Released
                </span>
              </div>
            </div>
          </motion.div>

          {/* CARD 4: 🌍 THE WANDERER */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className={`p-8 md:p-10 rounded-[24px] ${currentThemeCard} transition-all duration-300 flex flex-col h-full relative overflow-hidden group border border-espresso/10 dark:border-white/10`}
          >
            {/* Header / Title */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-copper block mb-1">
                  Collecting Experiences
                </span>
                <h3 className="text-2xl md:text-3xl font-display font-bold">🌍 The Wanderer</h3>
              </div>
              <div className="p-2.5 rounded-xl bg-copper/10 text-copper flex-shrink-0">
                <Compass size={18} />
              </div>
            </div>

            {/* Collage Section */}
            <div className="grid grid-cols-12 gap-3 aspect-[16/10] w-full rounded-2xl overflow-hidden mb-6">
              {/* Image 1 (Left, Large) */}
              <div 
                className="col-span-7 relative rounded-xl overflow-hidden border border-espresso/10 dark:border-white/5 bg-espresso/5 dark:bg-white/5 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                onClick={() => {
                  if (!wandererImageErrors[0]) setActiveLightboxImage(beyondResumeImages.wanderer[0]);
                }}
              >
                {!wandererImageErrors[0] ? (
                  <motion.img 
                    src={beyondResumeImages.wanderer[0]} 
                    alt="Travel memory 1" 
                    onError={() => {
                      const errs = [...wandererImageErrors];
                      errs[0] = true;
                      setWandererImageErrors(errs);
                    }}
                    whileHover={{ scale: 1.08, filter: "brightness(1.05)" }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-espresso/5 dark:bg-white/5">
                    <span className="text-xs font-mono font-bold text-copper uppercase">Add Image</span>
                  </div>
                )}
              </div>

              {/* Right stacked column */}
              <div className="col-span-5 flex flex-col gap-3">
                {/* Image 2 */}
                <div 
                  className="h-[calc(50%-6px)] relative rounded-xl overflow-hidden border border-espresso/10 dark:border-white/5 bg-espresso/5 dark:bg-white/5 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                  onClick={() => {
                    if (!wandererImageErrors[1]) setActiveLightboxImage(beyondResumeImages.wanderer[1]);
                  }}
                >
                  {!wandererImageErrors[1] ? (
                    <motion.img 
                      src={beyondResumeImages.wanderer[1]} 
                      alt="Travel memory 2" 
                      onError={() => {
                        const errs = [...wandererImageErrors];
                        errs[1] = true;
                        setWandererImageErrors(errs);
                      }}
                      whileHover={{ scale: 1.08, filter: "brightness(1.05)" }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center bg-espresso/5 dark:bg-white/5">
                      <span className="text-xs font-mono font-bold text-copper uppercase">Add Image</span>
                    </div>
                  )}
                </div>

                {/* Image 3 */}
                <div 
                  className="h-[calc(50%-6px)] relative rounded-xl overflow-hidden border border-espresso/10 dark:border-white/5 bg-espresso/5 dark:bg-white/5 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                  onClick={() => {
                    if (!wandererImageErrors[2]) setActiveLightboxImage(beyondResumeImages.wanderer[2]);
                  }}
                >
                  {!wandererImageErrors[2] ? (
                    <motion.img 
                      src={beyondResumeImages.wanderer[2]} 
                      alt="Travel memory 3" 
                      onError={() => {
                        const errs = [...wandererImageErrors];
                        errs[2] = true;
                        setWandererImageErrors(errs);
                      }}
                      whileHover={{ scale: 1.08, filter: "brightness(1.05)" }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center bg-espresso/5 dark:bg-white/5">
                      <span className="text-xs font-mono font-bold text-copper uppercase">Add Image</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Story Content */}
            <div className="space-y-3 mb-6 flex-grow">
              <h4 className="text-lg font-bold font-display tracking-tight text-espresso dark:text-ivory leading-snug">
                Every destination has a story.
              </h4>
              <p className={`text-sm ${currentThemeSubtext} leading-relaxed text-justify`}>
                Travel allows me to experience new cultures, meet new people, and see the world from different perspectives. Every journey teaches me something I bring back into both life and work.
              </p>
            </div>

            {/* Travel Badges */}
            <div className="pt-4 border-t border-espresso/5 dark:border-white/5 flex flex-wrap gap-2 mt-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-copper/5 border border-copper/10 rounded-full text-xs font-semibold text-copper transition-all duration-300 shadow-sm cursor-default">
                ✈️ Explorer
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-copper/5 border border-copper/10 rounded-full text-xs font-semibold text-copper transition-all duration-300 shadow-sm cursor-default">
                📍 New Places
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-copper/5 border border-copper/10 rounded-full text-xs font-semibold text-copper transition-all duration-300 shadow-sm cursor-default">
                🌎 New Perspectives
              </span>
            </div>
          </motion.div>

          {/* CARD 5: 🧘 THE MEDITATIVE */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className={`p-8 md:p-10 rounded-[24px] ${currentThemeCard} transition-all duration-300 flex flex-col h-full relative overflow-hidden group border border-espresso/10 dark:border-white/10 lg:col-span-2`}
          >
            {/* Header with breathing animation around icon */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-copper block mb-1">
                  Finding Balance
                </span>
                <h3 className="text-2xl md:text-3xl font-display font-bold">🧘 The Meditative</h3>
              </div>
              <div className="relative">
                <motion.div 
                  animate={{ scale: [1, 1.4, 1], opacity: [0.15, 0.4, 0.15] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-copper/30 rounded-full filter blur-md"
                />
                <div className="relative p-2.5 rounded-xl bg-copper/10 text-copper flex-shrink-0 z-10">
                  <Sparkles size={18} />
                </div>
              </div>
            </div>

            {/* Layout for Meditative */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center flex-grow w-full">
              {/* Image side - stays visible in both states! */}
              <div className="md:col-span-5 relative aspect-[16/11] md:aspect-square w-full rounded-2xl overflow-hidden bg-espresso/5 dark:bg-white/5 border border-espresso/5 dark:border-white/5 shadow-md">
                {!meditativeImageError ? (
                  <motion.img 
                    src={beyondResumeImages.meditative} 
                    alt="Finding Balance through Meditation" 
                    onError={() => setMeditativeImageError(true)}
                    animate={{
                      scale: isMeditating 
                        ? (breathingPhase === "inhale" ? 1.08 : breathingPhase === "hold" ? 1.10 : 1.0)
                        : 1.0
                    }}
                    transition={{ 
                      duration: isMeditating 
                        ? (breathingPhase === "inhale" ? 4 : breathingPhase === "hold" ? 2 : 8)
                        : 0.5,
                      ease: "easeInOut"
                    }}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-espresso/5 dark:bg-white/5">
                    <span className="text-4xl mb-2">🧘</span>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-copper">Add Image</span>
                    <p className="text-[10px] text-espresso/40 dark:text-ivory/40 mt-1">Place meditation.jpg in public/images/beyond-the-resume/</p>
                  </div>
                )}
                
                {/* Vibe matching overlay that pulses gently with the breathing cycle */}
                <AnimatePresence>
                  {isMeditating && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ 
                        opacity: breathingPhase === "inhale" ? 0.35 : breathingPhase === "hold" ? 0.45 : 0.15 
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ 
                        duration: breathingPhase === "inhale" ? 4 : breathingPhase === "hold" ? 2 : 8,
                        ease: "easeInOut" 
                      }}
                      className={`absolute inset-0 mix-blend-color pointer-events-none ${
                        meditationVibe === "forest" 
                          ? "bg-emerald-600" 
                          : meditationVibe === "sunset" 
                          ? "bg-amber-600" 
                          : "bg-indigo-600"
                      }`}
                    />
                  )}
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent opacity-30 pointer-events-none" />
              </div>

              {/* Right side: Storytelling OR Active Breathing Panel */}
              <div className="md:col-span-7 h-full w-full flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  {!isMeditating ? (
                    <motion.div 
                      key="bio-view"
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col justify-between h-full space-y-6"
                    >
                      <div className="space-y-4">
                        <h4 className="text-xl font-bold font-display tracking-tight text-espresso dark:text-ivory leading-snug">
                          Calm mind. Better decisions.
                        </h4>
                        <p className={`text-sm ${currentThemeSubtext} leading-relaxed text-justify`}>
                          In a fast-paced world, I make time to pause. Meditation helps me stay focused, manage stress, and approach challenges with clarity and patience - qualities that support both my professional and personal life.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center pt-2">
                        <button
                          onClick={() => setIsMeditating(true)}
                          className="px-6 py-4 bg-copper hover:bg-copper/90 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-copper/25 flex items-center justify-center gap-2"
                        >
                          Begin Breathing Bliss 🌸
                        </button>
                        <p className="text-[11px] font-mono text-espresso/40 dark:text-ivory/40">
                          *Guided 4-7-8 breathing pacer with zen atmospheres
                        </p>
                      </div>

                      {/* Bottom Badges */}
                      <div className="pt-4 border-t border-espresso/5 dark:border-white/5 flex flex-wrap gap-2 mt-auto">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-copper/5 border border-copper/10 rounded-full text-xs font-semibold text-copper transition-all duration-300 shadow-sm cursor-default">
                          🧠 Focus
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-copper/5 border border-copper/10 rounded-full text-xs font-semibold text-copper transition-all duration-300 shadow-sm cursor-default">
                          ⚖️ Balance
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-copper/5 border border-copper/10 rounded-full text-xs font-semibold text-copper transition-all duration-300 shadow-sm cursor-default">
                          🌱 Growth
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="meditation-view"
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 15 }}
                      transition={{ duration: 0.3 }}
                      className={`rounded-2xl p-5 md:p-6 flex flex-col justify-between min-h-[420px] transition-all duration-500 relative overflow-hidden border border-white/10 w-full ${
                        meditationVibe === "forest" 
                          ? "bg-gradient-to-br from-[#0c2415] via-[#05110a] to-[#010503] text-green-100" 
                          : meditationVibe === "sunset"
                          ? "bg-gradient-to-br from-[#2e151b] via-[#15070a] to-[#050102] text-amber-100"
                          : "bg-gradient-to-br from-[#0b0c24] via-[#040411] to-[#000003] text-indigo-100"
                      }`}
                    >
                      {/* Subtle cosmic overlay background */}
                      <div className="absolute inset-0 bg-radial-at-t from-white/5 via-transparent to-transparent pointer-events-none" />

                      {/* Header Options */}
                      <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-3 z-10 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                          </span>
                          <span className="text-[9px] font-mono uppercase tracking-widest text-white/60 font-semibold">Live Zen Session</span>
                        </div>

                        {/* Vibe switchers */}
                        <div className="flex gap-1 bg-black/40 backdrop-blur-md p-1 rounded-full border border-white/5">
                          {[
                            { id: "forest", label: "🌲 Forest" },
                            { id: "sunset", label: "🌅 Sunset" },
                            { id: "cosmic", label: "🌌 Cosmic" }
                          ].map((v) => (
                            <button
                              key={v.id}
                              onClick={() => setMeditationVibe(v.id as any)}
                              className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider transition-all ${
                                meditationVibe === v.id 
                                  ? "bg-white/10 text-white shadow-sm border border-white/10" 
                                  : "text-white/40 hover:text-white/75"
                              }`}
                            >
                              {v.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Main breathing guide sphere */}
                      <div className="flex flex-col items-center justify-center my-auto py-2 z-10 text-center w-full">
                        {/* Breath cycle status text */}
                        <motion.div
                          key={breathingPhase}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4 }}
                          className="mb-4"
                        >
                          <h4 className="text-2xl md:text-3xl font-display font-black uppercase tracking-widest text-white">
                            {breathingPhase === "inhale" && "🌬️ Inhale"}
                            {breathingPhase === "hold" && "✨ Hold"}
                            {breathingPhase === "exhale" && "💨 Exhale"}
                          </h4>
                          <p className="text-[10px] text-white/60 tracking-wider uppercase mt-0.5">
                            {breathingPhase === "inhale" && "Fill your lungs with crisp life energy"}
                            {breathingPhase === "hold" && "Let the calm expand inside your chest"}
                            {breathingPhase === "exhale" && "Release every ounce of tension"}
                          </p>
                        </motion.div>

                        {/* Interactive Animated breathing orb */}
                        <div className="relative w-32 h-32 md:w-36 md:h-36 flex items-center justify-center mb-4">
                          {/* Outer pulsing energy halo */}
                          <motion.div 
                            animate={{
                              scale: breathingPhase === "inhale" ? [1, 1.3] : breathingPhase === "hold" ? [1.3, 1.35, 1.3] : [1.3, 1],
                              opacity: breathingPhase === "hold" ? [0.4, 0.7, 0.4] : [0.2, 0.4]
                            }}
                            transition={{ 
                              duration: breathingPhase === "inhale" ? 4 : breathingPhase === "hold" ? 2 : 8,
                              ease: "easeInOut",
                              repeat: breathingPhase === "hold" ? Infinity : 0
                            }}
                            className={`absolute inset-0 rounded-full blur-2xl opacity-30 ${
                              meditationVibe === "forest" 
                                ? "bg-emerald-400" 
                                : meditationVibe === "sunset" 
                                ? "bg-amber-400" 
                                : "bg-indigo-400"
                            }`}
                          />

                          {/* Concentric glowing ring 1 */}
                          <motion.div 
                            animate={{
                              scale: breathingPhase === "inhale" ? 1.4 : breathingPhase === "hold" ? 1.4 : 1,
                            }}
                            transition={{ 
                              duration: breathingPhase === "inhale" ? 4 : 8,
                              ease: "easeInOut"
                            }}
                            className={`absolute w-24 h-24 rounded-full border border-dashed opacity-25 ${
                              meditationVibe === "forest" ? "border-emerald-300" : meditationVibe === "sunset" ? "border-amber-300" : "border-indigo-300"
                            }`}
                          />

                          {/* Solid inner breath-scaling sphere */}
                          <motion.div 
                            animate={{
                              scale: breathingPhase === "inhale" ? 1.3 : breathingPhase === "hold" ? 1.3 : 1,
                            }}
                            transition={{ 
                              duration: breathingPhase === "inhale" ? 4 : 8,
                              ease: "easeInOut"
                            }}
                            className={`w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-2xl relative border z-10 ${
                              meditationVibe === "forest" 
                                ? "bg-gradient-to-br from-emerald-500/80 to-[#040e08] border-emerald-400/40" 
                                : meditationVibe === "sunset" 
                                ? "bg-gradient-to-br from-amber-500/80 to-[#12050b] border-amber-400/40" 
                                : "bg-gradient-to-br from-indigo-500/80 to-[#02030d] border-indigo-400/40"
                            }`}
                          >
                            {/* Countdown seconds */}
                            <span className="text-2xl font-display font-black tracking-tight text-white block leading-none">
                              {breathSeconds}
                            </span>
                            <span className="text-[8px] font-mono uppercase tracking-widest text-white/50 mt-0.5">seconds</span>
                          </motion.div>
                        </div>

                        {/* Bottom audio wave mockup visualizer for extreme bliss */}
                        <div className="flex items-center justify-center gap-1 h-4 mb-3">
                          {[0.8, 0.4, 0.9, 0.5, 0.7, 0.3, 0.8, 0.6, 0.4, 0.9].map((val, idx) => (
                            <motion.div
                              key={idx}
                              animate={{
                                scaleY: breathingPhase === "hold" ? [1, 1.2, 1] : [1, val * 2.5, 1]
                              }}
                              transition={{
                                duration: 1.5 + (idx % 3) * 0.3,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                              className={`w-[2.5px] rounded-full origin-center ${
                                meditationVibe === "forest" 
                                  ? "bg-emerald-400/50" 
                                  : meditationVibe === "sunset" 
                                  ? "bg-amber-400/50" 
                                  : "bg-indigo-400/50"
                              }`}
                              style={{ height: "10px" }}
                            />
                          ))}
                        </div>

                        {/* Breath count tracker */}
                        <div className="px-3.5 py-1 bg-white/5 rounded-full border border-white/5 inline-flex items-center gap-1.5">
                          <span className="text-[10px] font-mono font-bold text-white/80">✨ Cycles Completed: {completedBreaths}</span>
                        </div>
                      </div>

                      {/* Footer Back/Exit button */}
                      <div className="w-full flex justify-between items-center z-10 pt-3 border-t border-white/10 mt-2">
                        <span className="text-[9px] font-mono text-white/40">4-7-8 Breathing Technique</span>
                        <button
                          onClick={() => setIsMeditating(false)}
                          className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-colors"
                        >
                          Gentle Exit 🙏
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Fun Pill Badges Strip */}
        <div className="mt-24 text-center">
          <p className={`text-xs uppercase tracking-[0.25em] font-bold text-copper mb-6`}>Core Curiosities & Spark</p>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              { label: "Coffee", emoji: "☕" },
              { label: "Data", emoji: "📊" },
              { label: "Cricket", emoji: "🏏" },
              { label: "Cooking", emoji: "🍗" },
              { label: "Travel", emoji: "🌍" },
              { label: "Wildlife", emoji: "🦅" },
              { label: "AI", emoji: "🤖" },
              { label: "Gaming", emoji: "🎮" }
            ].map((pill, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1, rotate: [0, -3, 3, 0], y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={`px-5 py-2.5 rounded-full border text-xs font-bold tracking-wide uppercase cursor-default flex items-center gap-2 transition-all duration-300 ${isDarkMode ? 'bg-white/5 border-white/10 hover:border-copper/60 hover:bg-copper/10 text-[#EBE5DC]' : 'bg-white border-espresso/10 hover:border-copper hover:bg-copper/5 text-espresso'}`}
              >
                <span>{pill.emoji}</span>
                <span>{pill.label}</span>
              </motion.div>
            ))}
          </div>
        </div>



        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeLightboxImage && (
            <div 
              className="fixed inset-0 bg-black/95 backdrop-blur-md z-[100] flex items-center justify-center p-4 cursor-zoom-out"
              onClick={() => setActiveLightboxImage(null)}
            >
              <button 
                className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                onClick={() => setActiveLightboxImage(null)}
              >
                <X size={20} />
              </button>
              <motion.img 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                src={activeLightboxImage} 
                alt="Travel memory full view" 
                className="max-w-full max-h-[85vh] rounded-xl object-contain shadow-2xl border border-white/5 cursor-default"
                onClick={(e) => e.stopPropagation()}
                referrerPolicy="no-referrer"
              />
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState<'landing' | 'professional' | 'personal'>('landing');

  return (
    <AnimatePresence mode="wait">
      {view === 'landing' && (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Landing onSelect={setView} />
        </motion.div>
      )}
      {view === 'professional' && (
        <motion.div
          key="professional"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Portfolio onBack={() => setView('landing')} />
        </motion.div>
      )}
      {view === 'personal' && (
        <motion.div
          key="personal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <PersonalRealm onBack={() => setView('landing')} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

