import { Globe, Mail, Linkedin, Phone, Download, Send } from 'lucide-react';

export default function ProfileCard() {
  return (
    <div className="w-full md:w-[380px] glass-card rounded-2xl overflow-hidden flex flex-col shrink-0 z-10 h-[600px] md:h-full relative group">
      {/* Main Profile Image Area - Increased size and removed clip-path */}
      <div className="relative h-[55%] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-dark-base via-transparent to-transparent z-10 opacity-80" />
        <div className="absolute inset-0 bg-primary/10 z-10 mix-blend-overlay" />
        <img
          src="https://stupid-coffee-cow.myfilebase.com/ipfs/QmRHBC483xoiDyXapMr22XK5Rbqzqooe3apm866mgEfrnp" // Changed dimensions for better portrait aspect
          alt="Lukman Zakaria"
          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        
        {/* Name and Role Overlay - Moved onto the image for a more immersive look */}
        <div className="absolute bottom-0 left-0 w-full p-6 z-20 flex flex-col items-center text-center">
          <h1 className="text-3xl font-bold text-white mb-1 tracking-tight drop-shadow-lg">Lukman Zakaria</h1>
          <div className="px-3 py-1 bg-primary/90 backdrop-blur-sm rounded-full shadow-lg">
            <p className="text-dark-base font-bold uppercase tracking-widest text-[10px]">
              Machine Learning Engineer
            </p>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-col items-center pt-8 flex-grow px-8 text-center relative z-20 bg-gradient-to-b from-dark-base to-transparent">
        
        {/* Social Links */}
        <div className="flex gap-4 mb-8">
          {[
            { Icon: Mail, href: 'LukmanZ' },
            { Icon: Linkedin, href: 'https://www.linkedin.com/in/lukman-zakaria-3443a522a/' },
            { Icon: Phone, href: 'CallMe' },
            { Icon: Globe, href: '#' },
          ].map(({ Icon, href }, index) => (
            <a
              key={index}
              href={href}
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-primary hover:border-primary hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(120,204,109,0.4)] transition-all duration-300"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        {/* Stats or Short Bio could go here, keeping it clean for now */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 border-t border-white/10 bg-black/20 mt-auto">
        <button className="group/btn flex items-center justify-center gap-2 py-6 font-bold text-xs uppercase tracking-widest text-white hover:text-primary transition-colors relative overflow-hidden">
          <span className="absolute inset-0 bg-white/5 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
          <span className="relative z-10 flex items-center gap-2">
            Download CV <Download size={16} />
          </span>
        </button>
        <button className="group/btn flex items-center justify-center gap-2 py-6 font-bold text-xs uppercase tracking-widest text-white hover:text-primary border-l border-white/10 transition-colors relative overflow-hidden">
          <span className="absolute inset-0 bg-white/5 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
          <span className="relative z-10 flex items-center gap-2">
            Contact Me <Send size={16} />
          </span>
        </button>
      </div>
    </div>
  );
}
