import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import blackImg from '../assets/images/black.jpeg';
import liquidChromeImg from '../assets/images/LiquidChrome.jpeg';
import titaniumSilverImg from '../assets/images/TitaniumSilver.jpeg';
import solarGoldImg from '../assets/images/SolarGold.jpeg';
import { RevealContainer, RevealItem } from './CrazyScrollReveal';

const materials = [
  { name: 'Obsidian Black', hex: '#050505', color: 'bg-black', img: blackImg },
  { name: 'Liquid Chrome', hex: '#C0C0C0', color: 'bg-zinc-300', img: liquidChromeImg },
  { name: 'Titanium Silver', hex: '#B5B7BB', color: 'bg-zinc-400', img: titaniumSilverImg },
  { name: 'Solar Gold', hex: '#D4AF37', color: 'bg-amber-600', img: solarGoldImg },
];

export default function EvolutionChamber() {
  const [selected, setSelected] = useState(materials[0]);

  return (
    <section id="evolution" className="relative min-h-screen w-full flex flex-col justify-center px-8 md:px-16 overflow-hidden bg-black">
      {/* Dynamic Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={selected.img}
            src={selected.img}
            alt={selected.name}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-60" />
      </div>

      <RevealContainer className="relative z-10 grid md:grid-cols-3 gap-20 items-center">
        <div className="col-span-1">
          <RevealItem direction="down" className="flex items-center gap-4 mb-4">
            <span className="font-sans text-[10px] tracking-[0.3em] opacity-40">04</span>
          </RevealItem>
          <RevealItem direction="left">
            <h2 className="font-serif text-[3.5vw] md:text-[3vw] uppercase leading-tight mb-8 tracking-tight">
              Evolution<br />Chamber
            </h2>
          </RevealItem>
          <RevealItem direction="up">
            <p className="max-w-xs font-sans text-xs tracking-wider leading-loose opacity-60 mb-12">
              Craft your identity. Choose your materials. Shape your machine.
            </p>
          </RevealItem>
          <RevealItem direction="up">
            <button className="group flex items-center gap-4 px-8 py-4">
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase">Start customizing</span>
              <div className="w-4 h-4 flex items-center justify-center">
                <div className="w-1 h-1 bg-white" />
              </div>
            </button>
          </RevealItem>
        </div>

        <div className="col-span-1" />

        <div className="col-span-1 flex flex-col gap-8 items-end">
          {materials.map((m) => (
            <RevealItem direction="right" key={m.name}>
              <button
                onClick={() => setSelected(m)}
                className="group flex items-center gap-6"
              >
                <span className={`font-sans text-[9px] tracking-[0.3em] uppercase transition-opacity ${selected.name === m.name ? 'opacity-100' : 'opacity-30'}`}>
                  {m.name}
                </span>
                <div className={`w-8 h-8 p-1 transition-all border rounded-full ${selected.name === m.name ? 'border-white/40 scale-110' : 'border-transparent'}`}>
                  <div className={`w-full h-full rounded-full ${m.color} shadow-inner shadow-black/40`} />
                </div>
              </button>
            </RevealItem>
          ))}

          <RevealItem direction="up" className="mt-20 flex flex-col gap-2 items-end opacity-20">
            <div className="w-12 h-[1px] bg-white" />
            <div className="w-8 h-[1px] bg-white" />
            <div className="w-4 h-[1px] bg-white" />
          </RevealItem>
        </div>
      </RevealContainer>
    </section>
  );
}
