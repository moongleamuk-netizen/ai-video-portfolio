/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  ArrowRight, 
  Monitor, 
  Cpu, 
  Zap, 
  Brain, 
  Video, 
  Layers, 
  Palette, 
  Music, 
  MessageSquare, 
  Mail, 
  Linkedin, 
  Phone, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Award,
  History,
  Target,
  Settings
} from 'lucide-react';

// --- Components ---

const SectionTitle = ({ title, subtitle, number }: { title: string, subtitle?: string, number: string }) => (
  <div className="mb-16">
    <div className="flex items-center gap-4 mb-4">
      <span className="text-emerald-500 font-mono text-sm tracking-widest uppercase">[{number}]</span>
      <div className="h-[1px] w-12 bg-emerald-500/30"></div>
    </div>
    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">{title}</h2>
    {subtitle && <p className="text-zinc-400 text-lg max-w-2xl leading-relaxed">{subtitle}</p>}
  </div>
);

const WorkCard = ({ category, description, image, index }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.6 }}
    viewport={{ once: true }}
    className="group relative aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-white/5"
  >
    <img 
      src={image} 
      alt={category} 
      className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-all duration-700 group-hover:scale-110"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
    <div className="absolute inset-0 p-8 flex flex-col justify-end">
      <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-3">
          {category}
        </span>
        <h3 className="text-2xl font-bold text-white mb-2">{category} Production</h3>
        <p className="text-zinc-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">
          {description}
        </p>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100">
        <Play className="text-white fill-white ml-1" size={24} />
      </div>
    </div>
  </motion.div>
);

const SkillBlock = ({ title, icon: Icon, index }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.05, duration: 0.4 }}
    viewport={{ once: true }}
    className="p-6 rounded-xl bg-zinc-900/50 border border-white/5 hover:border-emerald-500/30 transition-all group"
  >
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
        <Icon size={20} />
      </div>
      <span className="font-semibold text-zinc-200">{title}</span>
    </div>
  </motion.div>
);

const ToolCard = ({ name, category, icon: Icon, featured = false }: { name: string, category: string, icon: any, featured?: boolean }) => (
  <div className={`p-8 rounded-2xl border transition-all duration-500 ${featured ? 'bg-emerald-500/5 border-emerald-500/20 ring-1 ring-emerald-500/10' : 'bg-zinc-900/30 border-white/5 hover:bg-zinc-900/50'}`}>
    <div className="flex flex-col gap-4">
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${featured ? 'bg-emerald-500 text-black' : 'bg-zinc-800 text-zinc-400'}`}>
        <Icon size={28} />
      </div>
      <div>
        <h4 className="text-xl font-bold text-white mb-1">{name}</h4>
        <p className="text-zinc-500 text-sm uppercase tracking-widest font-mono">{category}</p>
      </div>
    </div>
  </div>
);

const NeuralBackgroundEffects = () => {
  const particles = Array.from({ length: 40 });
  const shapes = Array.from({ length: 12 });
  const dustMotes = Array.from({ length: 50 });

  return (
    <div className="absolute inset-0 z-[3] pointer-events-none overflow-hidden">
      {/* Volumetric Light Rays */}
      <motion.div 
        animate={{ 
          rotate: [-5, 5, -5],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-1/2 -left-1/4 w-[150%] h-[200%] bg-[conic-gradient(from_0deg_at_50%_0%,transparent_0deg,rgba(16,185,129,0.05)_10deg,transparent_20deg,rgba(59,130,246,0.05)_40deg,transparent_60deg)] origin-top blur-[60px]"
      />

      {/* Ethereal Particles */}
      {particles.map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          initial={{ 
            x: `${Math.random() * 100}%`, 
            y: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.2 + 0.05,
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{ 
            x: [
              `${Math.random() * 100}%`, 
              `${Math.random() * 100}%`, 
              `${Math.random() * 100}%`
            ],
            y: [
              `${Math.random() * 100}%`, 
              `${Math.random() * 100}%`, 
              `${Math.random() * 100}%`
            ],
            opacity: [0.05, 0.3, 0.05]
          }}
          transition={{ 
            duration: Math.random() * 30 + 30, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute w-1 h-1 bg-emerald-400/40 rounded-full blur-[2px]"
        />
      ))}

      {/* Cinematic Dust Motes */}
      {dustMotes.map((_, i) => (
        <motion.div
          key={`dust-${i}`}
          initial={{ 
            x: `${Math.random() * 100}%`, 
            y: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.1
          }}
          animate={{ 
            y: ['0%', '-20%'],
            x: [`${Math.random() * 100}%`, `${(Math.random() * 100) + 5}%`],
            opacity: [0, 0.15, 0]
          }}
          transition={{ 
            duration: Math.random() * 15 + 15, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute w-[1px] h-[1px] bg-white/30 rounded-full"
        />
      ))}

      {/* Glowing Geometric Shapes */}
      {shapes.map((_, i) => (
        <motion.div
          key={`shape-${i}`}
          initial={{ 
            x: `${Math.random() * 100}%`, 
            y: `${Math.random() * 100}%`,
            rotate: Math.random() * 360,
            opacity: 0.03
          }}
          animate={{ 
            x: [
              `${Math.random() * 100}%`, 
              `${Math.random() * 100}%`
            ],
            y: [
              `${Math.random() * 100}%`, 
              `${Math.random() * 100}%`
            ],
            rotate: [0, 360],
            opacity: [0.02, 0.1, 0.02]
          }}
          transition={{ 
            duration: Math.random() * 60 + 60, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute w-48 h-48 border border-emerald-500/10 rounded-lg blur-[3px]"
          style={{ 
            clipPath: i % 3 === 0 ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' : 
                      i % 3 === 1 ? 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' : 'none' 
          }}
        />
      ))}
      
      {/* Large Soft Glows */}
      <motion.div 
        animate={{ 
          x: ['-10%', '10%', '-10%'],
          y: ['-10%', '10%', '-10%'],
          opacity: [0.05, 0.15, 0.05]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px]"
      />
      <motion.div 
        animate={{ 
          x: ['10%', '-10%', '10%'],
          y: ['10%', '-10%', '10%'],
          opacity: [0.05, 0.15, 0.05]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px]"
      />
    </div>
  );
};

const NeuralFlow = () => {
  return (
    <div className="absolute inset-0 z-[2] opacity-20 pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <defs>
          <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#10b981" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.path
            key={`flow-${i}`}
            d={`M -100 ${200 + i * 150} Q 250 ${100 + i * 50} 500 ${200 + i * 150} T 1100 ${200 + i * 150}`}
            stroke="url(#flowGradient)"
            strokeWidth="0.5"
            fill="transparent"
            animate={{
              d: [
                `M -100 ${200 + i * 150} Q 250 ${100 + i * 50} 500 ${200 + i * 150} T 1100 ${200 + i * 150}`,
                `M -100 ${200 + i * 150} Q 250 ${300 + i * 50} 500 ${200 + i * 150} T 1100 ${200 + i * 150}`,
                `M -100 ${200 + i * 150} Q 250 ${100 + i * 50} 500 ${200 + i * 150} T 1100 ${200 + i * 150}`
              ],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </svg>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const workCategories = [
    { category: "Documentary", description: "Deeply immersive AI-enhanced factual storytelling with cinematic visual fidelity.", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&h=450&auto=format&fit=crop" },
    { category: "Storytelling", description: "Narrative-driven content that pushes the boundaries of digital imagination.", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&h=450&auto=format&fit=crop" },
    { category: "TVC", description: "High-end television commercials produced with cutting-edge generative workflows.", image: "https://images.unsplash.com/photo-1579165466541-74e2beeac7df?q=80&w=800&h=450&auto=format&fit=crop" },
    { category: "OVC", description: "Optimized online video content designed for maximum engagement and impact.", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800&h=450&auto=format&fit=crop" },
    { category: "UGC", description: "Authentic-feeling user generated content powered by advanced AI consistency.", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&h=450&auto=format&fit=crop" },
    { category: "Song Videos", description: "Visually stunning music videos that translate sound into surreal AI landscapes.", image: "https://images.unsplash.com/photo-1514525253344-f814d0743b1a?q=80&w=800&h=450&auto=format&fit=crop" },
    { category: "Short Films", description: "Experimental and cinematic short-form cinema created entirely by AI.", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=800&h=450&auto=format&fit=crop" },
    { category: "Promotional", description: "Strategic brand videos that communicate value through futuristic aesthetics.", image: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=800&h=450&auto=format&fit=crop" },
    { category: "Religious", description: "Inspirational and spiritual content crafted with reverence and visual awe.", image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=800&h=450&auto=format&fit=crop" },
    { category: "Inspirational", description: "Motivational content designed to spark emotion and drive action through AI.", image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=800&h=450&auto=format&fit=crop" },
  ];

  const skills = [
    { title: "AI Video Production", icon: Video },
    { title: "Creative Direction", icon: Target },
    { title: "Storytelling", icon: History },
    { title: "Ad Creation", icon: Monitor },
    { title: "Script Development", icon: MessageSquare },
    { title: "Character Consistency", icon: Brain },
    { title: "Video Editing", icon: Layers },
    { title: "Sound Design", icon: Music },
    { title: "Color Grading", icon: Palette },
    { title: "Compositing", icon: Zap },
    { title: "Conversion Creative", icon: Sparkles },
  ];

  const certifications = [
    { title: "Advanced Prompt Engineering", issuer: "AI Research Institute", date: "2024" },
    { title: "Generative AI Mastery", issuer: "Creative Tech Academy", date: "2023" },
    { title: "AI Workflow Automation", issuer: "Systems Design Lab", date: "2024" },
    { title: "Neural Video Production", issuer: "Future Media Group", date: "2023" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 py-4 ${scrolled ? 'bg-black/80 backdrop-blur-2xl border-b border-white/5' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-black">
              <Zap size={20} fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase">AI Visionary</span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-400">
            <a href="#about" className="hover:text-emerald-400 transition-colors">Story</a>
            <a href="#work" className="hover:text-emerald-400 transition-colors">Portfolio</a>
            <a href="#tools" className="hover:text-emerald-400 transition-colors">Stack</a>
            <a href="#contact" className="px-6 py-2 rounded-full border border-white/20 hover:border-emerald-500 hover:text-white transition-all">Contact</a>
          </div>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center px-6 pt-20 overflow-hidden bg-black">
        {/* Immersive Background Visual */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1920&h=1080&auto=format&fit=crop" 
            alt="Cinematic AI Production" 
            className="w-full h-full object-cover opacity-50 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>
          
          {/* Cinematic Overlays */}
          <div className="absolute inset-0 vignette z-[1]"></div>
          <div className="absolute inset-0 film-grain z-[2]"></div>
          
          {/* Animated HUD Grid */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]">
            <motion.div 
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-emerald-500/5"
            />
          </div>

          {/* Ethereal Particles and Geometric Drifts */}
          <NeuralBackgroundEffects />
          
          {/* Neural Flow (AI Motion Graphic) */}
          <NeuralFlow />
        </div>

        {/* HUD Elements (Camera/Editing) */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          {/* Camera Crosshair */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-emerald-500/20 rounded-full flex items-center justify-center">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-48 h-48 border border-dashed border-emerald-500/10 rounded-full"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute w-56 h-56 border border-dashed border-emerald-500/5 rounded-full"
            />
            
            <div className="w-1 h-1 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-emerald-500/40"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-emerald-500/40"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-emerald-500/40"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-emerald-500/40"></div>
          </div>

          {/* Corner Brackets */}
          <motion.div 
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] opacity-20"
          >
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-emerald-500"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-emerald-500"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-emerald-500"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-emerald-500"></div>
          </motion.div>

          {/* Global Scanning Line */}
          <motion.div 
            animate={{ top: ['-10%', '110%'] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-[1px] bg-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.3)] z-0"
          />

          {/* Cinematic Lens Flare */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div 
              animate={{ 
                x: ['-10%', '10%', '-10%'],
                y: ['-5%', '5%', '-5%'],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] mix-blend-screen"
            />
            <motion.div 
              animate={{ 
                x: ['10%', '-10%', '10%'],
                y: ['5%', '-5%', '5%'],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] mix-blend-screen"
            />
            {/* Horizontal Streak */}
            <motion.div 
              animate={{ 
                opacity: [0.1, 0.3, 0.1],
                scaleX: [1, 1.2, 1]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent blur-sm"
            />
            {/* Ghosting Elements */}
            {[...Array(3)].map((_, i) => (
              <motion.div 
                key={i}
                animate={{ 
                  x: [i * 100, (i + 1) * 120, i * 100],
                  y: [i * 50, (i + 1) * 60, i * 50],
                  opacity: [0.05, 0.15, 0.05]
                }}
                transition={{ duration: 10 + i * 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-12 h-12 rounded-full bg-emerald-500/10 blur-md"
                style={{ left: `${30 + i * 15}%`, top: `${40 + i * 10}%` }}
              />
            ))}
          </div>

          {/* Top Bar Readouts */}
          <div className="absolute top-24 left-12 right-12 flex justify-between items-start opacity-60">
            <div className="flex flex-col gap-1 font-mono text-[10px] text-emerald-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                <span>LIVE NEURAL FEED</span>
              </div>
              <div className="flex items-center gap-2">
                <span>LATENCY: 14ms</span>
                <motion.div 
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-1 h-1 rounded-full bg-emerald-500"
                />
              </div>
              <div className="flex items-center gap-2">
                <span>BITRATE: </span>
                <motion.span
                  animate={{ opacity: [1, 0.8, 1] }}
                  transition={{ duration: 0.1, repeat: Infinity }}
                >
                  {Math.floor(Math.random() * 100) + 850} Mbps
                </motion.span>
              </div>
            </div>
            <div className="flex flex-col gap-1 font-mono text-[10px] text-zinc-400 text-right">
              <div>VEO3_ENGINE_v4.2</div>
              <div className="flex items-center justify-end gap-2">
                <span>RENDER_MODE: </span>
                <span className="text-white">CINEMATIC_ULTRA</span>
              </div>
              <div className="flex items-center justify-end gap-2">
                <span>FRAME_CONSISTENCY: </span>
                <motion.span
                  animate={{ opacity: [1, 0.7, 1] }}
                  transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
                  className="text-emerald-500"
                >
                  0.998
                </motion.span>
              </div>
            </div>
          </div>

          {/* Side Editing Panels */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute right-12 top-1/2 -translate-y-1/2 space-y-6 hidden xl:block"
          >
            <div className="w-64 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 relative overflow-hidden">
              <motion.div 
                animate={{ top: ['-100%', '200%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-1/2 bg-emerald-500/5 blur-xl pointer-events-none"
              />
              <div className="flex items-center justify-between mb-4 relative z-10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500">Neural Layers</span>
                <Layers size={14} className="text-zinc-500" />
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Depth Map', val: 88 },
                  { label: 'Motion Vector', val: 94 },
                  { label: 'Character Consistency', val: 99 },
                  { label: 'Environment Seed', val: 72 }
                ].map((item, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-[9px] font-mono text-zinc-400">
                      <span>{item.label}</span>
                      <span>{item.val}%</span>
                    </div>
                    <div className="h-1 bg-zinc-800 rounded-full overflow-hidden relative">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.val}%` }}
                        transition={{ duration: 1.5, delay: 1 + (i * 0.1) }}
                        className="h-full bg-emerald-500/60 relative"
                      >
                        <motion.div 
                          animate={{ left: ['-100%', '200%'] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
                          className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]"
                        />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center">
              <motion.div 
                animate={{ height: [20, 40, 20], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-[1px] bg-emerald-500/30"
              />
            </div>

            <div className="w-64 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 relative overflow-hidden">
              <motion.div 
                animate={{ top: ['-100%', '200%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-1/2 bg-emerald-500/5 blur-xl pointer-events-none"
              />
              <div className="flex items-center justify-between mb-4 relative z-10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500">AI Camera Control</span>
                <Cpu size={14} className="text-zinc-500" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['FOCAL_AI', 'AUTO_PROMPT', 'STYLE_LOCK', 'SEED_GEN'].map((btn, i) => (
                  <div key={i} className={`px-2 py-2 rounded border text-[8px] font-bold text-center transition-all ${i === 0 ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]' : 'bg-white/5 border-white/10 text-zinc-400'}`}>
                    {btn}
                    {i === 0 && (
                      <motion.div 
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-emerald-500/5 rounded pointer-events-none"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Bottom Timeline Concept */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="absolute bottom-12 left-12 right-12 h-16 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl flex items-center px-6 gap-4 hidden md:flex"
          >
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                <Play size={16} fill="currentColor" />
              </div>
              <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-zinc-500">
                <Settings size={16} />
              </div>
            </div>
            <div className="flex-1 h-8 bg-zinc-900/50 rounded flex items-center px-2 gap-[2px] overflow-hidden relative">
              {[...Array(60)].map((_, i) => (
                <motion.div 
                  key={i} 
                  animate={{ height: [4, Math.random() * 20 + 4, 4] }}
                  transition={{ duration: 1 + Math.random(), repeat: Infinity, ease: "easeInOut" }}
                  className={`w-[2px] rounded-full ${i % 10 === 0 ? 'bg-emerald-500/60' : 'bg-zinc-700'}`}
                />
              ))}
              <motion.div 
                animate={{ left: ['0%', '100%'] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 bottom-0 w-[2px] bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] z-10"
              />
            </div>
            <div className="font-mono text-[10px] text-emerald-500">00:14:22:09</div>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto relative z-20 w-full">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-[10px] font-mono font-bold uppercase tracking-[0.2em] mb-8">
              <Sparkles size={14} />
              Elite AI Video Production Expert
            </div>
            <h1 className="font-display text-8xl md:text-[160px] font-bold tracking-tight leading-[0.75] mb-8 uppercase relative group">
              <span className="block text-white relative">
                If you can
                <span className="absolute -top-4 -right-8 text-[10px] font-mono text-emerald-500 opacity-40 tracking-[0.5em] hidden md:block">
                  [NEURAL_DREAM_v2]
                </span>
              </span>
              <motion.span 
                animate={{ 
                  textShadow: [
                    "0 0 15px rgba(16, 185, 129, 0.2)",
                    "0 0 35px rgba(16, 185, 129, 0.5)",
                    "0 0 15px rgba(16, 185, 129, 0.2)"
                  ],
                  opacity: [1, 0.9, 1, 0.95, 1]
                }}
                transition={{ 
                  textShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 0.15, repeat: Infinity, repeatDelay: 2 }
                }}
                className="block text-holographic relative overflow-hidden font-stylized text-4xl md:text-7xl tracking-[0.2em] py-4"
              >
                dream it,
                <motion.div 
                  animate={{ left: ['-100%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-25deg] blur-md"
                />
              </motion.span>
              <span className="block text-white relative">
                I can create
              </span>
              <motion.span 
                animate={{ 
                  textShadow: [
                    "0 0 10px rgba(16, 185, 129, 0.2)",
                    "0 0 25px rgba(16, 185, 129, 0.4)",
                    "0 0 10px rgba(16, 185, 129, 0.2)"
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="block text-emerald-400 relative font-stylized text-4xl md:text-7xl tracking-[0.2em] py-4"
              >
                it by AI.
                <motion.span 
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -bottom-2 left-0 w-full h-[1px] bg-emerald-500/30"
                />
              </motion.span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 mb-12 leading-relaxed max-w-2xl font-light">
              Bridging <span className="text-white font-medium border-b border-white/20">15+ years</span> of cinematic production mastery with 
              <span className="text-white font-medium border-b border-white/20"> 2+ years</span> of cutting-edge AI innovation. Transforming UK's creative landscape through neural workflows.
            </p>
            <div className="flex flex-wrap gap-6">
              <a href="#work" className="px-10 py-5 rounded-full bg-emerald-500 text-black font-bold flex items-center gap-3 hover:bg-emerald-400 transition-all group">
                View My Work <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="px-10 py-5 rounded-full bg-zinc-900 border border-white/10 text-white font-bold hover:bg-zinc-800 transition-all">
                Contact Me
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-zinc-500">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-emerald-500 to-transparent"></div>
        </div>
      </section>

      {/* 2. ABOUT ME / MY STORY */}
      <section id="about" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 bg-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&h=1000&auto=format&fit=crop" 
                  alt="AI Video Expert" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 p-8 rounded-2xl bg-emerald-500 text-black shadow-2xl">
                <p className="text-4xl font-bold mb-1">15+</p>
                <p className="text-sm font-bold uppercase tracking-wider leading-tight">Years Industry Experience</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <SectionTitle number="01" title="The Evolution of a Creator" />
              <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
                <p>
                  My journey began 15 years ago in the world of traditional cinematography. I've spent over a decade mastering the nuances of light, shadow, and narrative structure for TV media and commercial brands.
                </p>
                <p>
                  Two years ago, I saw the future. I didn't just adopt AI; I rebuilt my entire production philosophy around it. Since then, I've been serving UK-based law firms, accounting giants, local businesses, and educational platforms with content that was previously impossible to achieve.
                </p>
                <p className="text-white font-medium italic">
                  "I don't just use tools. I build complete AI production workflows that turn abstract dreams into cinematic reality."
                </p>
                <div className="pt-8 grid grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-white font-bold mb-2">Industries Served</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Law & Finance</li>
                      <li>• TV Media & Film</li>
                      <li>• Charities & NGOs</li>
                      <li>• EdTech Platforms</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Focus</h4>
                    <ul className="text-sm space-y-1">
                      <li>• AI-First Production</li>
                      <li>• Creative Direction</li>
                      <li>• Scalable Workflows</li>
                      <li>• High-Conversion Ads</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. PREVIOUS WORK SHOWCASING */}
      <section id="work" className="py-32 px-6 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            number="02" 
            title="Portfolio Showcase" 
            subtitle="A curated selection of AI-driven creative proof across diverse categories."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {workCategories.map((work, index) => (
              <WorkCard 
                key={index} 
                category={work.category}
                description={work.description}
                image={work.image}
                index={index} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. MY SKILLS */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            number="03" 
            title="Core Expertise" 
            subtitle="Deep technical skills combined with conversion-focused creative thinking."
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <SkillBlock 
                key={index} 
                title={skill.title}
                icon={skill.icon}
                index={index} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. AI TOOLS I MASTER ON */}
      <section id="tools" className="py-32 px-6 bg-zinc-950/50 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionTitle 
            number="04" 
            title="The AI Stack" 
            subtitle="I don’t just use tools. I build complete AI production workflows."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <ToolCard name="Veo3" category="Next-Gen Video" icon={Video} featured />
            <ToolCard name="Kling" category="Cinematic Motion" icon={Sparkles} featured />
            <ToolCard name="RunwayML" category="Gen-3 Alpha" icon={Layers} featured />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <ToolCard name="Midjourney" category="Visual Assets" icon={Palette} />
            <ToolCard name="Nano Banana" category="Image Synthesis" icon={Brain} />
            <ToolCard name="ChatGPT" category="Scripting" icon={MessageSquare} />
            <ToolCard name="ElevenLabs" category="AI Voice" icon={Music} />
          </div>

          <div className="mt-16 p-10 rounded-3xl bg-zinc-900/50 border border-white/5 text-center">
            <p className="text-zinc-400 text-lg">
              Mastering the full spectrum of modern production: <br />
              <span className="text-white font-medium">Generation • Scripting • Prompting • Voice • Post-Production Enhancement</span>
            </p>
          </div>
        </div>
      </section>

      {/* 6. MY CERTIFICATIONS */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-emerald-500 font-mono text-sm tracking-widest uppercase">[05]</span>
                <div className="h-[1px] w-12 bg-emerald-500/30"></div>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">AI Expertise & Certifications</h2>
              <p className="text-emerald-500 font-bold italic text-xl">“I stay ahead of AI — not behind it.”</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-zinc-900 border border-white/5 hover:border-emerald-500/50 transition-all group"
              >
                <Award className="text-emerald-500 mb-6 group-hover:scale-110 transition-transform" size={32} />
                <h4 className="text-lg font-bold text-white mb-2 leading-tight">{cert.title}</h4>
                <p className="text-zinc-500 text-sm mb-4">{cert.issuer}</p>
                <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">{cert.date}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT ME */}
      <section id="contact" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-zinc-900 to-black p-12 md:p-20 rounded-[40px] border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
              <div>
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
                  Let’s create something <br />
                  <span className="text-emerald-500">extraordinary with AI.</span>
                </h2>
                <div className="space-y-8 mt-12">
                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Email</p>
                      <p className="text-xl font-medium text-white">hello@aivisionary.pro</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Phone</p>
                      <p className="text-xl font-medium text-white">+44 7700 900000</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                      <Linkedin size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">LinkedIn</p>
                      <p className="text-xl font-medium text-white">linkedin.com/in/aivideoexpert</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-black/40 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-white/10">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">Full Name</label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500 transition-colors text-white" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">Email Address</label>
                      <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500 transition-colors text-white" placeholder="john@company.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">Project Type</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500 transition-colors text-white appearance-none">
                      <option className="bg-zinc-900">Commercial / TVC</option>
                      <option className="bg-zinc-900">Short Film / Documentary</option>
                      <option className="bg-zinc-900">Brand Storytelling</option>
                      <option className="bg-zinc-900">Other AI Production</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">Your Vision</label>
                    <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500 transition-colors text-white" placeholder="Tell me about your project..."></textarea>
                  </div>
                  <button className="w-full py-5 rounded-xl bg-emerald-500 text-black font-bold hover:bg-emerald-400 transition-all flex items-center justify-center gap-3 group">
                    Let’s Work Together <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Bottom */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 opacity-50">
            <div className="w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400">
              <Zap size={16} fill="currentColor" />
            </div>
            <span className="text-sm font-bold tracking-tighter uppercase">AI Visionary</span>
          </div>
          <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest">
            © 2026 AI Video Production Expert • London, UK
          </p>
          <div className="flex gap-8 text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Credits</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
