import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 md:px-16 py-10"
    >
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
        </div>
        <span className="font-sans text-xs tracking-[0.3em] font-medium uppercase">Obsidian</span>
      </div>

      <div className="hidden md:flex gap-12">
        {['Machine', 'Vision', 'Technology', 'Experience', 'Lineup'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="font-sans text-[10px] tracking-[0.2em] uppercase opacity-50 hover:opacity-100 transition-opacity">
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-8">
        <button className="font-sans text-[10px] tracking-[0.2em] uppercase opacity-70 hover:opacity-100 transition-opacity">
          Menu
        </button>
        <div className="w-6 h-[1.5px] bg-white opacity-70" />
      </div>
    </motion.nav>
  );
}
