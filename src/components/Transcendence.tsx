import { motion } from 'motion/react';
import transcendenceVideo from '../assets/videos/lastfr.mp4';
import { RevealContainer, RevealItem } from './CrazyScrollReveal';

export default function Transcendence() {
  return (
    <section className="relative w-full py-24 px-8 md:px-16 overflow-hidden bg-black flex flex-col items-center justify-center text-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={transcendenceVideo} type="video/mp4" />
        </video>
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-70" />
      </div>

      <RevealContainer className="relative z-10 max-w-3xl">
        <RevealItem direction="down" className="flex justify-center items-center gap-4 mb-4">
          <span className="font-sans text-[10px] tracking-[0.3em] opacity-40">06</span>
          <div className="w-12 h-[1px] bg-white/20" />
        </RevealItem>

        <RevealItem direction="zoom">
          <h2 className="font-serif text-[6vw] md:text-[5vw] uppercase leading-tight mb-12 tracking-tight">
            Transcendence
          </h2>
        </RevealItem>

        <RevealItem direction="up" className="flex flex-col gap-2 font-sans text-[11px] tracking-[0.25em] uppercase opacity-40 mb-16 leading-relaxed">
          <p>You don't drive this machine.</p>
          <p>You merge with it.</p>
          <br />
          <p>This is not a car.</p>
          <p>This is a living entity.</p>
        </RevealItem>

        <RevealItem direction="up">
          <button className="group relative flex items-center gap-4 border border-white/10 px-12 py-6 overflow-hidden mx-auto hover:border-white/40 transition-colors">
            <div className="absolute inset-0 bg-white/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500" />
            <span className="relative z-10 font-sans text-[10px] tracking-[0.4em] uppercase">Become One</span>
            <div className="relative z-10 w-4 h-4 border border-white/40 rounded-full flex items-center justify-center">
              <div className="w-1 h-1 bg-white" />
            </div>
          </button>
        </RevealItem>
      </RevealContainer>
    </section>
  );
}
