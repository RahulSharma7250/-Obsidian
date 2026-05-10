import { LayoutGroup, motion } from 'motion/react';
import sanctuaryVideo from '../assets/videos/video8.mp4';
import { RevealContainer, RevealItem } from './CrazyScrollReveal';

export default function InteriorSanctuary() {
  return (
    <section id="experience" className="relative min-h-screen w-full flex flex-col justify-center px-8 md:px-16 overflow-hidden bg-black">
      {/* Full Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={sanctuaryVideo} type="video/mp4" />
        </video>
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,black_100%)] opacity-60" />
      </div>

      <RevealContainer className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-20">
        <div className="max-w-2xl">
          <RevealItem direction="down" className="flex items-center gap-4 mb-4">
            <span className="font-sans text-[10px] tracking-[0.3em] opacity-40">03</span>
          </RevealItem>

          <RevealItem direction="left" className="grid grid-cols-3 gap-8 p-12 backdrop-blur-sm bg-white/[0.02]">
            {[
              { label: 'Environment', value: '21°', status: 'Optimal' },
              { label: 'Mind', value: 'Calm', status: 'Focused' },
              { label: 'Body', value: 'Stable', status: 'Comfort' },
            ].map((i) => (
              <div key={i.label} className="text-center">
                <span className="block font-sans text-[8px] tracking-[0.2em] uppercase opacity-30 mb-4">{i.label}</span>
                <span className="block font-sans text-2xl font-light mb-1">{i.value}</span>
                <span className="block font-sans text-[6px] tracking-[0.2em] uppercase opacity-30">{i.status}</span>
              </div>
            ))}
          </RevealItem>
        </div>

        <div className="max-w-md text-right">
          <RevealItem direction="zoom">
            <h2 className="font-serif text-[4vw] md:text-[3vw] uppercase leading-tight mb-8 tracking-tight">
              Interior<br />Sanctuary
            </h2>
          </RevealItem>
          <RevealItem direction="up">
            <p className="font-sans text-xs tracking-wider leading-loose opacity-60 mb-8">
              A space that calms your mind and connects you to the purest form of driving.
            </p>
          </RevealItem>
          <RevealItem direction="right" className="flex items-center justify-end gap-4 opacity-40 uppercase tracking-[0.2em] text-[8px] font-sans">
            <span>Peace. Focus. Connection.</span>
            <div className="w-4 h-4 flex items-center justify-center">
              <div className="w-1 h-1 bg-white" />
            </div>
          </RevealItem>
        </div>
      </RevealContainer>
    </section>
  );
}
