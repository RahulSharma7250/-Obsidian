import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import CanvasBackground from './CanvasBackground';
import heroVideo from '../assets/videos/hero2.mp4';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col justify-center px-8 md:px-16 overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-105"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-40" />
      </div>

      <div className="relative z-10 max-w-4xl perspective-[1000px]">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 0.3, type: "spring" }}
          className="flex items-center gap-6 mb-8 mt-12 md:mt-16"
        >
          <span className="font-sans text-[9px] tracking-[0.4em] uppercase opacity-40">MMXXV</span>
          <div className="w-8 h-[1px] bg-white/20" />
          <span className="font-sans text-[9px] tracking-[0.4em] uppercase opacity-40">Limited Series</span>
          <div className="w-8 h-[1px] bg-white/20" />
          <span className="font-sans text-[9px] tracking-[0.4em] uppercase opacity-40">01 / 25</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 80, scale: 0.9, filter: 'blur(20px)', rotateX: 30 }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', rotateX: 0 }}
          transition={{ duration: 2, delay: 0.5, type: "spring", stiffness: 40, damping: 15 }}
          className="font-serif text-[7.5vw] md:text-[5.5vw] leading-[1.05] uppercase tracking-[0.05em] mb-12 origin-left"
          style={{ transformStyle: 'preserve-3d' }}
        >
          Beyond<br />Velocity
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, x: -40, filter: 'blur(15px)' }}
          animate={{ opacity: 0.6, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 0.9, type: "spring", stiffness: 50 }}
          className="max-w-md font-sans text-[10px] leading-[2.5] tracking-[0.3em] uppercase space-y-2 mb-16"
        >
          <p>Obsidian is not built to follow roads.</p>
          <p>It's engineered to redefine what's possible.</p>
          <p>This is not a car. This is a living entity.</p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 40, scale: 0.8, filter: 'blur(15px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 1.2, type: "spring", stiffness: 50 }}
          className="group relative flex items-center gap-6 border border-white/20 px-10 py-5 overflow-hidden hover:border-white/50 transition-colors"
        >
          <div className="absolute inset-0 bg-white/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
          <span className="relative z-10 font-sans text-[10px] tracking-[0.4em] uppercase">Enter the Void</span>
          <div className="relative z-10 w-6 h-6 border border-white/40 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
        </motion.button>
      </div>

      {/* Side Decorative Text */}
      <div className="hidden lg:flex absolute right-16 top-1/2 -translate-y-1/2 flex-col gap-4 items-center">
        <span className="font-sans text-[10px] tracking-[0.5em] uppercase [writing-mode:vertical-rl] opacity-40">This is not a car</span>
      </div>

      {/* Play Intro Button Top Right */}
      <div className="absolute right-16 top-32 flex flex-col items-center gap-4">
        <span className="font-sans text-[8px] tracking-[0.3em] uppercase opacity-50">Play Intro</span>
        <button className="w-12 h-12 flex items-center justify-center group">
          <Play className="w-4 h-4 fill-white" />
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span className="font-sans text-[8px] tracking-[0.3em] uppercase opacity-30">Scroll</span>
        <div className="w-[1px] h-12 bg-white/10 relative overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-white"
          />
        </div>
      </div>
    </section>
  );
}
