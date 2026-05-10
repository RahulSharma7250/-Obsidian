export default function Footer() {
  return (
    <footer className="relative py-12 px-8 md:px-16 flex flex-col md:flex-row justify-between items-center gap-8 bg-black">
      <div className="flex flex-col gap-1 items-center md:items-start">
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase opacity-40">Obsidian Motors</span>
        <span className="font-sans text-[8px] tracking-[0.2em] uppercase opacity-20">© 2025 All Rights Reserved</span>
      </div>

      <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center opacity-30">
        <div className="w-2 h-2 bg-white rounded-full" />
      </div>

      <div className="flex gap-8 items-center">
         <div className="flex flex-col gap-1 items-center md:items-end">
           <span className="font-sans text-[9px] tracking-[0.3em] uppercase opacity-40">Engineered to Transcend</span>
           <div className="flex gap-4">
             <a href="#" className="font-sans text-[8px] tracking-[0.2em] uppercase opacity-20 hover:opacity-60 transition-opacity">Privacy</a>
             <a href="#" className="font-sans text-[8px] tracking-[0.2em] uppercase opacity-20 hover:opacity-60 transition-opacity">Terms</a>
           </div>
         </div>
      </div>
    </footer>
  );
}
