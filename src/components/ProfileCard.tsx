import { Globe, Mail, Linkedin, Phone, Download, Send } from 'lucide-react';

export default function ProfileCard() {
  return (
    <div className="w-full md:w-[380px] glass-card rounded-2xl overflow-hidden flex flex-col shrink-0 z-10 h-[600px] md:h-full relative">
      <div className="relative h-[45%] overflow-hidden profile-card-shape">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-base/80 z-10 mix-blend-multiply" />
        <img
          src="https://stupid-coffee-cow.myfilebase.com/ipfs/QmTiW8i4nDo5aA2CBq7tafWoUVGPZDBnp3tXhNxBYSbJZS"
          alt="Lukman Zakaria"
          className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="flex flex-col items-center pt-4 flex-grow px-8 text-center relative z-20">
        <div className="absolute top-[-40px] w-20 h-20 bg-dark-surface rounded-full flex items-center justify-center border-4 border-glass-border shadow-lg">
          <img 
            src="https://stupid-coffee-cow.myfilebase.com/ipfs/QmTiW8i4nDo5aA2CBq7tafWoUVGPZDBnp3tXhNxBYSbJZS" 
            alt="Avatar" 
            className="w-full h-full rounded-full p-1"
          />
        </div>

        <h1 className="text-3xl font-bold text-white mb-2 mt-6 tracking-tight">Lukman Zakaria</h1>
        <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10 mb-6">
          <p className="text-primary font-medium uppercase tracking-widest text-xs">
            Machine Learning Engineer
          </p>
        </div>

        <div className="flex gap-4 mb-8">
          {[
            { Icon: Mail, href: 'mailto:lukmanzakaria04@gmail.com' },
            { Icon: Linkedin, href: '#' },
            { Icon: Phone, href: 'tel:....' },
            { Icon: Globe, href: '#' },
          ].map(({ Icon, href }, index) => (
            <a
              key={index}
              href={href}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-primary transition-all duration-300"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 border-t border-white/10 bg-black/20 mt-auto">
        <button className="group flex items-center justify-center gap-2 py-5 font-bold text-xs uppercase tracking-widest text-white hover:text-primary transition-colors relative overflow-hidden">
          <span className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <span className="relative z-10 flex items-center gap-2">
            Download CV <Download size={16} />
          </span>
        </button>
        <button className="group flex items-center justify-center gap-2 py-5 font-bold text-xs uppercase tracking-widest text-white hover:text-primary border-l border-white/10 transition-colors relative overflow-hidden">
          <span className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <span className="relative z-10 flex items-center gap-2">
            Contact Me <Send size={16} />
          </span>
        </button>
      </div>
    </div>
  );
}
