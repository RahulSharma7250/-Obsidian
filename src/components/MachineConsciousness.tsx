import { motion } from 'motion/react';
import { useRef } from 'react';
import machineVideo from '../assets/videos/first_video.mp4';
import { RevealContainer, RevealItem } from './CrazyScrollReveal';

export default function MachineConsciousness() {
  const containerRef = useRef(null);

  return (
    <section id="machine" className="relative min-h-screen w-full flex flex-col justify-center px-8 md:px-16 overflow-hidden">
      {/* Full Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-105"
        >
          <source src={machineVideo} type="video/mp4" />
        </video>
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-50" />
      </div>

      <RevealContainer className="relative z-10 grid md:grid-cols-2 gap-20 items-center">
        <div className="max-w-xl">
          <RevealItem direction="right" className="flex items-center gap-4 mb-4">
            <span className="font-sans text-[10px] tracking-[0.3em] opacity-40">01</span>
          </RevealItem>
          <RevealItem direction="left">
            <h2 className="font-serif text-[4vw] md:text-[3.5vw] uppercase leading-tight mb-8 tracking-tight">
              The Machine<br />Consciousness
            </h2>
          </RevealItem>
          <RevealItem direction="up">
            <p className="max-w-md font-sans text-xs tracking-wider leading-loose opacity-60 mb-10">
              Built with intelligence that adapts, learns, evolves.
              Every drive connects you deeper to the machine.
            </p>
          </RevealItem>
          <RevealItem direction="up">
            <button className="group flex items-center gap-4 px-8 py-4">
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase">Explore the mind</span>
              <div className="w-4 h-4 flex items-center justify-center">
                <div className="w-1 h-1 bg-white" />
              </div>
            </button>
          </RevealItem>
        </div>

        <div className="relative flex justify-end">
          <div className="flex flex-col gap-6 items-end">
            {['Self-aware', 'Adaptive', 'Relentless', 'Unstoppable'].map((txt) => (
              <RevealItem direction="right" key={txt} className="flex items-center gap-4">
                <span className="font-sans text-[10px] tracking-[0.3em] uppercase opacity-40">{txt}</span>
                <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
              </RevealItem>
            ))}
          </div>
        </div>
      </RevealContainer>

      {/* Background Decorative Element */}
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-white/[0.02] rounded-full blur-3xl -z-10" />
    </section>
  );
}
