import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import nx1Video from '../assets/videos/NX1.mp4';
import vx2Video from '../assets/videos/VX2.mp4';
import zx3Video from '../assets/videos/ZX3.mp4';
import lx4Video from '../assets/videos/LX4.mp4';
import { RevealContainer, RevealItem } from './CrazyScrollReveal';

const cars = [
  { id: 'NX1', title: 'Hyper Coupe', video: nx1Video },
  { id: 'VX2', title: 'Performance Sedan', video: vx2Video },
  { id: 'ZX3', title: 'Track Beast', video: zx3Video },
  { id: 'LX4', title: 'Grand Tourer', video: lx4Video },
];

export default function Lineup() {
  return (
    <section id="lineup" className="relative py-12 md:py-24 px-4 sm:px-8 md:px-16 overflow-hidden bg-black">
      {/* Blending Gradients */}
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />
      <RevealContainer className="flex flex-col items-center mb-24">
        <RevealItem direction="down" className="flex items-center gap-4 mb-4">
          <span className="font-sans text-[10px] tracking-[0.3em] opacity-40">05</span>
        </RevealItem>
        <RevealItem direction="zoom">
          <h2 className="font-serif text-[4vw] md:text-[3vw] uppercase tracking-[0.1em] text-center">
            The Obsidian Lineup
          </h2>
        </RevealItem>
        <RevealItem direction="up">
          <span className="font-sans text-[8px] tracking-[0.4em] uppercase opacity-30 mt-4 block text-center">
            Four visions. One philosophy. Beyond velocity.
          </span>
        </RevealItem>
      </RevealContainer>

      <RevealContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
        {cars.map((car, idx) => (
          <RevealItem direction="up" key={car.id}>
            <div className="group relative w-full h-[60vh] lg:h-[70vh] overflow-hidden cursor-pointer border-r border-white/5 last:border-r-0">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              >
                <source src={car.video} type="video/mp4" />
              </video>

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700" />

              <div className="absolute inset-x-0 bottom-12 flex flex-col items-center px-4">
                <span className="block font-sans text-lg tracking-[0.2em] font-light mb-2 text-center">{car.id}</span>
                <span className="block font-sans text-[8px] tracking-[0.3em] uppercase opacity-60 mb-6 text-center">{car.title}</span>

                <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <span className="font-sans text-[9px] tracking-[0.3em] uppercase">Explore</span>
                  <div className="w-8 h-8 border border-white/20 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-3 h-3 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealContainer>
    </section>
  );
}
