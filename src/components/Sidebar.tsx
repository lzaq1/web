import { User, FileText, Briefcase, Palette, Send, Menu } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import clsx from 'clsx';

const navItems = [
  { to: '/', icon: User, label: 'About' },
  { to: '/resume', icon: FileText, label: 'Resume' },
  { to: '/projects', icon: Briefcase, label: 'Projects' },
  { to: '/contact', icon: Send, label: 'Contact' },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-3 bg-dark-surface rounded-full text-white shadow-lg border border-white/10"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-dark-base/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  clsx(
                    'flex flex-col items-center gap-2 transition-colors',
                    isActive ? 'text-primary' : 'text-gray-400 hover:text-white'
                  )
                }
              >
                <item.icon size={32} />
                <span className="text-sm font-medium uppercase tracking-wider">{item.label}</span>
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col w-20 glass-card rounded-2xl py-6 shrink-0 z-20 h-full items-center justify-center gap-6">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              clsx(
                'group flex flex-col items-center justify-center w-full py-2 relative transition-colors',
                isActive ? 'text-primary' : 'text-gray-400 hover:text-primary'
              )
            }
          >
            {({ isActive }) => (
              <>
                <div
                  className={clsx(
                    'absolute left-0 w-1 h-8 bg-primary rounded-r-md transition-opacity duration-300',
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                  )}
                />
                <item.icon
                  size={24}
                  className="mb-1 group-hover:scale-110 transition-transform duration-300"
                />
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-60 group-hover:opacity-100 transition-opacity">
                  {item.label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
