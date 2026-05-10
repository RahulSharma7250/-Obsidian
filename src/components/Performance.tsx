import { motion } from 'motion/react';
import performanceVideo from '../assets/videos/video5.mp4';
import { RevealContainer, RevealItem } from './CrazyScrollReveal';

export default function Performance() {
  return (
    <section id="technology" className="relative min-h-screen w-full flex flex-col justify-center px-8 md:px-16 overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={performanceVideo} type="video/mp4" />
        </video>
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-50" />
      </div>

      <RevealContainer className="relative z-10 grid md:grid-cols-2 gap-20 items-center w-full">
        <div>
          <RevealItem direction="down" className="flex items-center gap-4 mb-4">
            <span className="font-sans text-[10px] tracking-[0.3em] opacity-40">02</span>
            <div className="w-12 h-[1px] bg-white/20" />
          </RevealItem>
          <RevealItem direction="zoom">
            <h2 className="font-serif text-[8vw] md:text-[6vw] uppercase leading-[0.8] mb-2 tracking-tighter">
              0-100
            </h2>
          </RevealItem>
          <RevealItem direction="left">
            <span className="font-sans text-[10px] tracking-[0.4em] uppercase opacity-40 mb-12 block">In 1.72 seconds</span>
          </RevealItem>

          <RevealItem direction="up" className="max-w-md font-sans text-xs tracking-wider leading-loose opacity-60 mb-16 space-y-1">
            <p>Pure acceleration.</p>
            <p>Engineered perfection.</p>
            <p>Performance redefined.</p>
          </RevealItem>

          <RevealItem direction="up">
            <button className="group flex items-center gap-4 py-4">
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase">Discover performance</span>
              <div className="flex items-center gap-2">
                <div className="w-12 h-[1px] bg-white/20" />
                <div className="w-4 h-4 border border-white/40 rounded-full flex items-center justify-center">
                  <div className="w-1 h-1 bg-white" />
                </div>
              </div>
            </button>
          </RevealItem>
        </div>

        <div className="flex flex-col gap-16 md:items-end pr-8">
          <div className="flex flex-col gap-8 md:items-end">
            {[
              { label: 'Max Power', value: '1,250 HP' },
              { label: 'Top Speed', value: '431 KM/H' },
              { label: 'Redline', value: '8,000 RPM' },
            ].map((stat) => (
              <RevealItem direction="right" key={stat.label} className="text-right flex flex-col md:items-end">
                <span className="block font-sans text-xl tracking-[0.1em] font-light mb-1">{stat.value}</span>
                <span className="block font-sans text-[8px] tracking-[0.2em] uppercase opacity-40">{stat.label}</span>
              </RevealItem>
            ))}
          </div>
        </div>
      </RevealContainer>

      <div className="absolute bottom-12 right-16">
        <span className="font-serif text-[4vw] opacity-10 uppercase tracking-tighter select-none">03</span>
      </div>
    </section>
  );
}
