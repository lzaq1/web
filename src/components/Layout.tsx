import { ReactNode, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import ProfileCard from './ProfileCard';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Scroll to main content on mobile when route changes
    if (window.innerWidth < 768 && mainRef.current) {
      mainRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location.pathname]);

  return (
    <div className="flex items-center justify-center min-h-screen p-4 md:p-8">
      {/* Background Blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none z-[-1]" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none z-[-1]" />

      <div className="flex flex-col md:flex-row w-full max-w-7xl gap-6 h-auto md:h-[850px] relative">
        <Sidebar />
        <ProfileCard />
        
        <main ref={mainRef} className="flex-1 glass-card rounded-2xl overflow-hidden relative z-10 min-h-[500px]">
          <div className="h-full md:overflow-y-auto custom-scrollbar p-6 md:p-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
                className="h-full"
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
