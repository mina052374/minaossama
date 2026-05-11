/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Mail, Linkedin, Twitter, MessageSquare, ChevronRight, Play, Radio, PenTool } from 'lucide-react';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="relative min-h-screen selection:bg-brand-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-center mix-blend-difference">
        <div className="micro-label text-white">Mena Osama</div>
        <div className="flex gap-8">
          <a href="#services" className="micro-label text-white hover:opacity-100 transition-opacity">Expertise</a>
          <a href="#about" className="micro-label text-white hover:opacity-100 transition-opacity">Profile</a>
          <a href="#contact" className="micro-label text-white hover:opacity-100 transition-opacity">Connect</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
        <motion.div 
          style={{ opacity }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop" 
            alt="Media Workspace"
            className="w-full h-full object-cover opacity-30 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/20 via-brand-dark/60 to-brand-dark" />
        </motion.div>

        <div className="relative z-10 max-w-7xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="micro-label text-brand-accent mb-4 block">Media Professional</span>
            <h1 className="editorial-header mb-8">
              Mena Osama
            </h1>
            <p className="text-xl md:text-2xl font-light text-zinc-400 max-w-2xl leading-relaxed mb-10">
              Crafting narratives that resonate. Media strategist and content architect specializing in modern broadcasting and digital presence.
            </p>
            <div className="flex gap-4">
              <button className="bg-white text-brand-dark px-8 py-4 rounded-full font-medium hover:bg-brand-accent hover:text-white transition-all transform hover:scale-105">
                View Portfolio
              </button>
              <button className="border border-white/20 px-8 py-4 rounded-full font-medium hover:bg-white/5 transition-all">
                Let's Talk
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="micro-label">Scroll</span>
          <div className="w-px h-12 bg-white/20" />
        </motion.div>
      </section>

      {/* Expertise Section */}
      <section id="services" className="py-32 px-6 bg-brand-muted">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-4xl font-serif italic mb-6">Selective Expertise</h2>
              <p className="text-zinc-500 max-w-sm">
                Combining traditional journalistic integrity with modern digital strategy to build influential media presences.
              </p>
            </div>
            
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <ServiceCard 
                icon={<Radio className="w-6 h-6" />}
                title="Broadcasting Strategy"
                desc="Deep experience in radio and live broadcast management, optimizing for audience retention and engagement."
              />
              <ServiceCard 
                icon={<Play className="w-6 h-6" />}
                title="Visual Storytelling"
                desc="Directing and producing compelling video content that bridges the gap between news and entertainment."
              />
              <ServiceCard 
                icon={<PenTool className="w-6 h-6" />}
                title="Content Architecture"
                desc="Systematizing content workflows for multi-channel platforms without losing brand voice."
              />
              <ServiceCard 
                icon={<MessageSquare className="w-6 h-6" />}
                title="Public Relations"
                desc="Crisis communication and reputation management for high-stakes media figures and organizations."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2000&auto=format&fit=crop" 
                alt="Mena Osama Portrait"
                className="w-full h-full object-cover grayscale brightness-75"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-accent rounded-full flex items-center justify-center -rotate-12">
              <span className="micro-label text-white text-center px-4">10+ Years Experience</span>
            </div>
          </div>
          
          <div>
            <span className="micro-label text-brand-accent mb-4 block">The Profile</span>
            <h2 className="editorial-header text-5xl mb-8 italic">Journalism with a Vision</h2>
            <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
              <p>
                My journey in media began with a simple question: How do we tell stories that actually matter? Over the last decade, I've worked across broadcast, print, and digital mediums to answer exactly that.
              </p>
              <p>
                Based on a foundation of rigorous research and audience psychology, I help brands and individuals cut through the noise of the modern information age. My approach is disciplined, aesthetic, and results-driven.
              </p>
            </div>
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-brand-dark bg-zinc-800 flex items-center justify-center">
                    <span className="text-[10px] font-bold">L{i}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium text-zinc-500 italic">Collaborated with industry leading broadcasters & journals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-white text-brand-dark">
        <div className="max-w-4xl mx-auto text-center">
          <span className="micro-label text-brand-accent mb-6 block">Stay in touch</span>
          <h2 className="editorial-header text-6xl md:text-7xl mb-12">Let's create impact together.</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20">
            <ContactLink icon={<Mail />} label="Email" value="hello@menaosama.com" />
            <ContactLink icon={<Linkedin />} label="LinkedIn" value="/in/menaosama" />
            <ContactLink icon={<Twitter />} label="Twitter" value="@menaosama" />
          </div>

          <div className="relative group inline-block">
            <a href="mailto:mena@example.com" className="text-4xl md:text-5xl font-serif italic border-b-2 border-brand-accent pb-2 hover:opacity-70 transition-opacity">
              mena@media.com
            </a>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40">
        <div className="micro-label">© 2024 MENA OSAMA. ALL RIGHTS RESERVED.</div>
        <div className="flex gap-6 uppercase text-[10px] font-bold tracking-widest">
          <a href="#" className="hover:text-brand-accent">Instagram</a>
          <a href="#" className="hover:text-brand-accent">Medium</a>
          <a href="#" className="hover:text-brand-accent">Podcast</a>
        </div>
      </footer>
    </div>
  );
}

function ServiceCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-panel p-8"
    >
      <div className="w-12 h-12 rounded-xl bg-brand-accent/20 flex items-center justify-center text-brand-accent mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed">
        {desc}
      </p>
      <div className="mt-6 flex items-center gap-2 text-brand-accent text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
        Details <ChevronRight className="w-4 h-4" />
      </div>
    </motion.div>
  );
}

function ContactLink({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex flex-col items-center gap-3 group cursor-pointer text-brand-dark">
      <div className="w-16 h-16 rounded-full bg-brand-dark/5 flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-brand-accent group-hover:text-white">
        {icon}
      </div>
      <span className="micro-label opacity-40">{label}</span>
      <p className="font-medium">{value}</p>
    </div>
  );
}

