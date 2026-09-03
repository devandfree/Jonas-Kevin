/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, Rocket, Wrench, PenTool, Layout, Mail, Github, Linkedin, Twitter, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

// --- Icons / Vectors ---
const BehanceIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M8.22 10.66c-.46 0-.85.12-1.16.35-.31.23-.46.57-.46 1.02 0 .43.15.76.44.97.29.21.68.32 1.15.32h1.66v-2.66H8.22zm1.09 5.31c-.55 0-1.01-.13-1.38-.39-.37-.26-.55-.67-.55-1.22 0-.58.18-1 .55-1.27.37-.27.87-.4 1.48-.4h1.76v3.28H9.31zm4.72-4.08h4.59v-1.25h-4.59v1.25zm5.55 1.58c0-.79-.19-1.46-.57-2.02-.38-.56-.91-.98-1.58-1.25s-1.44-.41-2.31-.41c-1.07 0-1.97.23-2.69.69-.72.46-1.24 1.11-1.57 1.95-.33.84-.49 1.83-.49 2.97 0 1.16.16 2.15.49 2.99.33.84.85 1.49 1.57 1.95.72.46 1.62.69 2.71.69 1.25 0 2.24-.28 2.96-.85.72-.57 1.15-1.38 1.29-2.43h-2.11c-.13.43-.37.76-.71.97-.34.21-.78.32-1.31.32-.67 0-1.19-.19-1.55-.58-.36-.39-.56-1-.58-1.84h6.43c.02-.19.02-.45.02-.75zm-14.73.55c.78.28 1.4.74 1.87 1.38.47.64.7 1.45.7 2.43 0 .84-.17 1.56-.51 2.17-.34.61-.83 1.09-1.47 1.44-.64.35-1.41.52-2.3.52H0V6.63h4.63c.89 0 1.65.15 2.27.46.62.31 1.09.74 1.41 1.31.32.57.48 1.22.48 1.96 0 .9-.22 1.63-.67 2.19-.45.56-1.04.97-1.78 1.22l-1.49.25z"/>
  </svg>
);

const softwareIcons = [
  { name: 'Figma', colors: 'text-pink-500' },
  { name: 'Ps', colors: 'text-blue-400' },
  { name: 'Xd', colors: 'text-pink-600' },
  { name: 'Ai', colors: 'text-orange-500' },
  { name: 'Lr', colors: 'text-blue-300' },
  { name: 'Id', colors: 'text-pink-400' },
];

const projects = [
  {
    title: 'Aura Corporate Identity',
    category: 'Branding & Logo Design',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Eco Cosmetics Line',
    category: 'Packaging Design',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Urban Sound Festival',
    category: 'Poster & Print Design',
    image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Streetwear Brand Launch',
    category: 'Social Media & Marketing',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Vogue Editorial Layout',
    category: 'Editorial Design',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Abstract Geometric Series',
    category: 'Illustration',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop'
  }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#ff5a22]/30 relative">
      {/* Background ambient glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#ff5a22]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-[#ff5a22]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed top-[40%] left-[60%] w-[30%] h-[30%] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-24 space-y-20">
        {/* HERO SECTION */}
        <motion.section 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center space-y-8 relative z-10 pt-10"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center px-6 py-2 rounded-full border border-white/10 bg-white/[0.03] text-sm text-gray-300 backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.02)]">
            Hello I'm Jonas
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-[54px] font-medium tracking-tight max-w-[800px] leading-[1.15]">
            Crafting <span className="text-[#fc5c2c]">bold visuals</span> <br className="hidden md:block"/> for ambitious <span className="text-gray-400">brands.</span>
          </motion.h1>

          {/* Software Marquee / List */}
          <motion.div variants={staggerContainer} className="flex gap-4 sm:gap-6 flex-wrap justify-center mt-12 pt-8">
            {softwareIcons.map((app) => (
              <motion.div 
                key={app.name} 
                variants={scaleUp}
                whileHover={{ scale: 1.1 }}
                className="w-14 h-14 sm:w-[72px] sm:h-[72px] rounded-[1.25rem] border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent flex items-center justify-center backdrop-blur-md shadow-xl cursor-default"
              >
                <span className={`font-bold text-lg sm:text-xl ${app.colors}`}>{app.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* ABOUT ME SECTION */}
        <motion.section 
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0c0c0e] p-8 md:p-14 flex flex-col md:flex-row items-center gap-10 md:gap-16 shadow-2xl z-10"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
          
          {/* Image Area */}
          <motion.div variants={scaleUp} className="relative shrink-0 flex justify-center w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-[85%] bg-[#fc5c2c] rounded-full shadow-[0_0_40px_rgba(252,92,44,0.3)]" />
            <img 
              src="https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=600&auto=format&fit=crop" 
              alt="Jonas Kevin" 
              className="relative z-10 w-full h-full object-cover object-top rounded-b-full grayscale drop-shadow-2xl opacity-90 mix-blend-luminosity" 
              style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
            />
          </motion.div>

          {/* Text Area */}
          <motion.div variants={staggerContainer} className="flex-1 space-y-5 z-10 text-center md:text-left">
            <motion.div variants={fadeInUp} className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold">About Me</motion.div>
            <motion.div variants={fadeInUp} className="space-y-1">
              <h2 className="text-2xl sm:text-[32px] font-medium text-white leading-tight">I'm Jonas Kevin</h2>
              <h3 className="text-lg sm:text-xl text-gray-400">Graphic Designer.</h3>
            </motion.div>
            <motion.div variants={fadeInUp} className="text-xl sm:text-2xl font-medium pt-2">
              A <span className="text-[#fc5c2c]">Graphic Designer</span> <span className="inline-block ml-1 opacity-80">🖋️</span>
            </motion.div>
            <motion.p variants={fadeInUp} className="text-gray-400 text-xs sm:text-sm leading-[1.8] max-w-[500px] mx-auto md:mx-0 pt-2">
              Passionate Graphic Designer specializing in brand identity, typography, and visual storytelling. With a keen eye for detail, I craft compelling visual narratives that resonate across both print and digital platforms, helping brands establish a memorable presence.
            </motion.p>
            <motion.button variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-flex items-center gap-2 px-6 py-3 mt-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-xs font-medium tracking-wide">
              View Portfolio <ArrowRight size={14} className="ml-1 opacity-70" />
            </motion.button>
          </motion.div>
        </motion.section>

        {/* EXPERIENCE BANNER */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={scaleUp}
          className="rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/[0.05] to-[#0c0c0e] py-14 px-6 text-center shadow-2xl relative z-10 backdrop-blur-sm"
        >
          <div className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">10+</div>
          <div className="text-xl sm:text-2xl font-medium text-gray-300 mt-3">Years Of Experience</div>
        </motion.section>

        {/* SERVICES SECTION */}
        <div id="services" className="space-y-16">
          {/* SERVICE: Branding & Visual Identity */}
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="space-y-6 z-10 relative"
          >
            {/* Header card */}
            <motion.div variants={fadeInUp} className="flex items-center gap-6 rounded-[2.5rem] border border-white/10 bg-[#0c0c0e] p-6 sm:p-10 shadow-xl">
              <div className="w-14 h-14 sm:w-[68px] sm:h-[68px] rounded-full border border-[#fc5c2c]/30 flex items-center justify-center text-[#fc5c2c] shrink-0 bg-[#fc5c2c]/5">
                <PenTool size={26} strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-xl sm:text-[26px] font-semibold tracking-tight">Branding & Visual Identity</h2>
                <p className="text-gray-400 text-xs sm:text-sm mt-2">200+ Brands brought to life globally</p>
              </div>
            </motion.div>

            {/* Two columns */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Experience Card */}
              <motion.div variants={fadeInUp} className="rounded-[2.5rem] border border-white/10 bg-[#0c0c0e] p-8 sm:p-10 relative overflow-hidden group hover:border-[#fc5c2c]/30 transition-colors shadow-xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#fc5c2c]/[0.03] rounded-full blur-[50px] pointer-events-none" />
                <div className="flex items-center gap-5 mb-5 relative z-10">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#fc5c2c] to-[#d9481e] flex items-center justify-center text-white shrink-0 shadow-[0_4px_15px_rgba(252,92,44,0.3)]">
                    <Rocket size={18} className="ml-0.5 mb-0.5" />
                  </div>
                  <h3 className="text-lg font-medium tracking-wide">Experience</h3>
                </div>
                <div className="h-px bg-gradient-to-r from-white/10 to-transparent w-full mb-6 relative z-10" />
                <div className="space-y-5 text-[13px] sm:text-sm text-gray-400 leading-[1.8] relative z-10">
                  <p>10+ years of experience in crafting cohesive visual identities. Expertise in logo design, typography selection, and comprehensive brand guidelines that ensure consistency across all touchpoints.</p>
                  <p>Successfully rebranded over 50 corporate clients, leading to increased brand recognition and engagement.</p>
                </div>
              </motion.div>

              {/* Skills Card */}
              <motion.div variants={fadeInUp} className="rounded-[2.5rem] border border-white/10 bg-[#0c0c0e] p-8 sm:p-10 relative overflow-hidden group hover:border-[#fc5c2c]/30 transition-colors shadow-xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#fc5c2c]/[0.03] rounded-full blur-[50px] pointer-events-none" />
                <div className="flex items-center gap-5 mb-5 relative z-10">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#fc5c2c] to-[#d9481e] flex items-center justify-center text-white shrink-0 shadow-[0_4px_15px_rgba(252,92,44,0.3)]">
                    <Wrench size={18} />
                  </div>
                  <h3 className="text-lg font-medium tracking-wide">Skills</h3>
                </div>
                <div className="h-px bg-gradient-to-r from-white/10 to-transparent w-full mb-6 relative z-10" />
                <p className="text-[13px] sm:text-sm text-gray-400 leading-[1.8] relative z-10">
                  Logo Design, Brand Strategy, Typography, Color Theory, Art Direction, Corporate Identity, and Rebranding. Proficient in Adobe Illustrator, Photoshop, and vector graphics software.
                </p>
              </motion.div>
            </div>
            <motion.button variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-flex items-center gap-2 px-5 py-2.5 mt-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-[11px] uppercase tracking-wider font-medium text-gray-400">
              View my Behance <BehanceIcon />
            </motion.button>
          </motion.section>

          {/* SERVICE: Editorial & Marketing Design */}
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="space-y-6 z-10 relative"
          >
            {/* Header card */}
            <motion.div variants={fadeInUp} className="flex items-center gap-6 rounded-[2.5rem] border border-white/10 bg-[#0c0c0e] p-6 sm:p-10 shadow-xl">
              <div className="w-14 h-14 sm:w-[68px] sm:h-[68px] rounded-full border border-[#fc5c2c]/30 flex items-center justify-center text-[#fc5c2c] shrink-0 bg-[#fc5c2c]/5">
                <Layout size={26} strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-xl sm:text-[26px] font-semibold tracking-tight">Editorial & Marketing Design</h2>
                <p className="text-gray-400 text-xs sm:text-sm mt-2">500+ Layouts and campaigns delivered</p>
              </div>
            </motion.div>

            {/* Two columns */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Experience Card */}
              <motion.div variants={fadeInUp} className="rounded-[2.5rem] border border-white/10 bg-[#0c0c0e] p-8 sm:p-10 relative overflow-hidden group hover:border-[#fc5c2c]/30 transition-colors shadow-xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#fc5c2c]/[0.03] rounded-full blur-[50px] pointer-events-none" />
                <div className="flex items-center gap-5 mb-5 relative z-10">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#fc5c2c] to-[#d9481e] flex items-center justify-center text-white shrink-0 shadow-[0_4px_15px_rgba(252,92,44,0.3)]">
                    <Rocket size={18} className="ml-0.5 mb-0.5" />
                  </div>
                  <h3 className="text-lg font-medium tracking-wide">Experience</h3>
                </div>
                <div className="h-px bg-gradient-to-r from-white/10 to-transparent w-full mb-6 relative z-10" />
                <div className="space-y-5 text-[13px] sm:text-sm text-gray-400 leading-[1.8] relative z-10">
                  <p className="text-gray-200 font-medium">Print & Digital Design Specialist | 8+ Years Experience</p>
                  <p>Senior graphic designer specializing in both print and digital mediums. From engaging social media campaigns to multipage editorial layouts and bespoke packaging design, I ensure high-quality visual communication.</p>
                </div>
              </motion.div>

              {/* Skills Card */}
              <motion.div variants={fadeInUp} className="rounded-[2.5rem] border border-white/10 bg-[#0c0c0e] p-8 sm:p-10 relative overflow-hidden group hover:border-[#fc5c2c]/30 transition-colors shadow-xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#fc5c2c]/[0.03] rounded-full blur-[50px] pointer-events-none" />
                <div className="flex items-center gap-5 mb-5 relative z-10">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#fc5c2c] to-[#d9481e] flex items-center justify-center text-white shrink-0 shadow-[0_4px_15px_rgba(252,92,44,0.3)]">
                    <Wrench size={18} />
                  </div>
                  <h3 className="text-lg font-medium tracking-wide">Skills</h3>
                </div>
                <div className="h-px bg-gradient-to-r from-white/10 to-transparent w-full mb-6 relative z-10" />
                <p className="text-[13px] sm:text-sm text-gray-400 leading-[1.8] relative z-10">
                  Print Production, Layout Design, Packaging, Social Media Assets, Vector Illustration, and Image Retouching. Mastering Adobe InDesign, Photoshop, and delivering print-ready artwork for commercial production.
                </p>
              </motion.div>
            </div>
            <motion.button variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-flex items-center gap-2 px-5 py-2.5 mt-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-[11px] uppercase tracking-wider font-medium text-gray-400">
              View my Behance <BehanceIcon />
            </motion.button>
          </motion.section>
        </div>

        {/* RECENT PROJECTS / WORKS */}
        <motion.section 
          id="work"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="space-y-10 z-10 relative pt-10"
        >
          <motion.div variants={fadeInUp} className="space-y-4 mb-4">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">Selected Works</h2>
            <p className="text-gray-400 max-w-xl">A brief showcase of my recent design projects, highlighting visual identities, editorial layouts, and impactful branding.</p>
          </motion.div>
          
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {projects.map((project, index) => (
              <motion.div key={index} variants={fadeInUp} className="break-inside-avoid group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0c0c0e] shadow-lg cursor-pointer block">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110"
                />
                
                {/* Dark Gradient Overlay for Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Text Content */}
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <h3 className="text-xl font-semibold text-white mb-1">{project.title}</h3>
                  <p className="text-[13px] font-medium text-[#fc5c2c] uppercase tracking-wider">{project.category}</p>
                </div>

                {/* External Link Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75 group-hover:scale-100 scale-75">
                  <ExternalLink size={18} className="text-white" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CONTACT BANNER */}
        <motion.section 
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={scaleUp}
          className="mt-20 rounded-[3rem] border border-[#fc5c2c]/20 bg-gradient-to-br from-[#fc5c2c]/10 via-[#0c0c0e] to-[#0c0c0e] p-12 sm:p-20 text-center shadow-2xl relative z-10 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#fc5c2c]/10 rounded-full blur-[80px] pointer-events-none" />
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6 relative z-10">
            Have an awesome idea? <br className="hidden md:block"/> Let's bring it to life.
          </h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto relative z-10 leading-relaxed">
            I'm currently available for remote freelance projects. Let's create something beautiful and impactful together.
          </p>
          <motion.a 
            href="mailto:hello@jonaskevin.com"
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }} 
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#fc5c2c] text-white font-medium hover:bg-[#d9481e] transition-colors shadow-[0_0_20px_rgba(252,92,44,0.4)] relative z-10"
          >
            <Mail size={18} />
            hello@jonaskevin.com
          </motion.a>
        </motion.section>

      </main>

      {/* FOOTER */}
      <motion.footer 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="border-t border-white/5 bg-[#080808] pt-12 pb-8 relative z-10"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-bold text-white text-2xl tracking-tight">
            Jonas<span className="text-[#fc5c2c]">.</span>
          </div>
          
          <div className="flex gap-4">
            {[Github, Linkedin, Twitter].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>

          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Jonas Kevin.
          </p>
        </div>
      </motion.footer>
    </div>
  );
}
