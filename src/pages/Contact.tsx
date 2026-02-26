import { Send, Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="p-8 md:p-12">
      <div className="flex items-center mb-10 pb-4 border-b border-white/10">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-dark-base shadow-[0_0_15px_rgba(120,204,109,0.4)] mr-4">
          <Send size={20} />
        </div>
        <h2 className="text-2xl font-bold text-white">
          Get in <span className="text-primary">Touch</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {[
          { icon: Mail, title: 'Email', value: 'lukmanzakaria04@gmail.com' },
          { icon: Phone, title: 'Phone', value: '+6285785255577' },
          { icon: MapPin, title: 'Location', value: 'Setiabudi, South Jakarta' },
        ].map((item) => (
          <div
            key={item.title}
            className="flex flex-col items-center text-center p-6 bg-white/[0.03] rounded-xl border border-white/5 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group cursor-pointer hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-white group-hover:shadow-[0_0_15px_rgba(120,204,109,0.6)] transition-all duration-300">
              <item.icon size={24} />
            </div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
              {item.title}
            </h4>
            <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mb-12">
        <h3 className="text-xl font-bold text-white mb-8 relative inline-block">Contact Form</h3>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-1 group">
            <input
              className="w-full bg-dark-base border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:shadow-[0_0_10px_rgba(120,204,109,0.2)] transition-all duration-300"
              placeholder="Full Name"
              type="text"
            />
          </div>
          <div className="col-span-1 group">
            <input
              className="w-full bg-dark-base border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:shadow-[0_0_10px_rgba(120,204,109,0.2)] transition-all duration-300"
              placeholder="Email Address"
              type="email"
            />
          </div>
          <div className="col-span-2 group">
            <textarea
              className="w-full bg-dark-base border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:shadow-[0_0_10px_rgba(120,204,109,0.2)] transition-all duration-300"
              placeholder="Your Message"
              rows={4}
            />
          </div>
          <div className="col-span-2 flex justify-start">
            <button
              className="relative overflow-hidden bg-transparent border-2 border-primary text-white font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-full flex items-center gap-2 group hover:shadow-[0_0_20px_rgba(120,204,109,0.4)] transition-all duration-300"
              type="submit"
              onClick={(e) => e.preventDefault()}
            >
              <span className="absolute inset-0 w-full h-full bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0" />
              <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors">
                Send Message <Send size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </form>
      </div>

      <div className="relative w-full h-[300px] rounded-2xl overflow-hidden border border-white/10 bg-dark-base group">
        <div className="absolute inset-0 grayscale opacity-40 group-hover:opacity-30 transition-opacity duration-500">
           {/* Placeholder for map */}
           <div className="w-full h-full bg-neutral-800 flex items-center justify-center">
             <span className="text-gray-600">Map View</span>
           </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative group-hover:scale-110 transition-transform duration-500">
            <div className="absolute -inset-4 bg-primary/20 rounded-full blur-xl animate-pulse" />
            <MapPin className="text-primary relative z-10 drop-shadow-[0_0_10px_rgba(120,204,109,0.8)]" size={48} />
          </div>
        </div>
        <div className="absolute bottom-6 left-6 bg-dark-card/80 backdrop-blur-md p-4 rounded-lg border border-white/10 max-w-[200px] shadow-lg group-hover:border-primary/50 transition-colors duration-300">
          <p className="text-[10px] text-primary font-bold uppercase tracking-tighter mb-1 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Current Base
          </p>
          <p className="text-xs text-white">Setiabudi, South Jakarta</p>
        </div>
      </div>
    </div>
  );
}
