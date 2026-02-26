import { useState, useEffect } from 'react';
import { Send, Mail, Phone, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Configuration for Contact Page Images
// Easily add or remove images here by modifying this array
const contactImages = [
  {
    id: 1,
    url: 'https://stupid-coffee-cow.myfilebase.com/ipfs/QmaoMR2zY4BRM5yfLB3yeWse4a46C8zBLo1hVaoQsoQZ2p',
    alt: 'Workspace Setup',
    caption: 'New chapter unlocked'
  },
  {
    id: 2,
    url: 'https://stupid-coffee-cow.myfilebase.com/ipfs/QmfPrJkuZz6MmGe8ZZJFomTUDNGaaeeVcW9JZDhfzQPJAX',
    alt: 'Meeting Room',
    caption: 'Having fun journey'
  },
  {
    id: 3,
    url: 'https://stupid-coffee-cow.myfilebase.com/ipfs/QmYwQ4JNXvckSwtkRNPa4LppfN9kFJYPiZ5ELAuxhoDLxr',
    alt: 'asas',
    caption: 'Beach Vibes'
  },
  {
    id: 4,
    url: 'https://stupid-coffee-cow.myfilebase.com/ipfs/QmPPNzE3qn6xUZ81tsVp9s6zwmDTVKjjRNmYLzngAfnJxt',
    alt: 'asdasd',
    caption: 'Pikachu'
  },
  {
    id: 5,
    url: 'https://stupid-coffee-cow.myfilebase.com/ipfs/QmYX5AcPokwo5pb1BaZERJbSPSYLVXwpXvEfGhp4CrkPRy',
    alt: 'View',
    caption: 'Vitamin Sea'
  }
];

export default function Contact() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % contactImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + contactImages.length) % contactImages.length);
  };

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % contactImages.length);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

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
          { icon: Mail, title: 'Instagram', value: '@z_luqman' },
          { icon: Phone, title: 'Mail', value: 'LukmanZ' },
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

      {/* Image Slideshow Section */}
      <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden border border-white/10 bg-dark-base group">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            <img
              src={contactImages[currentIndex].url}
              alt={contactImages[currentIndex].alt}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-base/90 via-transparent to-transparent" />
            
            <div className="absolute bottom-0 left-0 p-8 w-full">
              <motion.h3 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-bold text-white mb-2"
              >
                {contactImages[currentIndex].caption}
              </motion.h3>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/30 hover:bg-primary text-white hover:text-dark-base backdrop-blur-sm border border-white/10 transition-all opacity-0 group-hover:opacity-100 z-10"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/30 hover:bg-primary text-white hover:text-dark-base backdrop-blur-sm border border-white/10 transition-all opacity-0 group-hover:opacity-100 z-10"
        >
          <ChevronRight size={24} />
        </button>

        {/* Dots Indicators */}
        <div className="absolute bottom-6 right-6 flex gap-2 z-10">
          {contactImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-primary w-6' : 'bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
