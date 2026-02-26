import { useState } from 'react';
import { Palette, Eye, Code } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'motion/react';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Dashboard',
    category: 'Web App',
    image: 'https://picsum.photos/seed/ecommerce/800/600',
    tags: ['React', 'Node.js'],
    desc: 'A comprehensive admin dashboard with real-time analytics, inventory tracking, and sales reporting.',
  },
  {
    id: 2,
    title: 'Finance App Redesign',
    category: 'Design',
    image: 'https://picsum.photos/seed/finance/800/600',
    tags: ['Figma', 'UX Research'],
    desc: 'Modernizing the user experience for a legacy banking application focusing on accessibility and speed.',
  },
  {
    id: 3,
    title: 'Social Travel Platform',
    category: 'Web App',
    image: 'https://picsum.photos/seed/travel/800/600',
    tags: ['Vue.js', 'Mapbox'],
    desc: 'Connecting travelers with local guides through a seamless booking interface and social feed.',
  },
  {
    id: 4,
    title: 'Image Generator AI',
    category: 'Mobile',
    image: 'https://picsum.photos/seed/ai/800/600',
    tags: ['Python', 'TensorFlow'],
    desc: 'Generating unique artwork using deep learning models and natural language processing prompts.',
  },
];

const categories = ['All', 'Web App', 'Mobile', 'Design'];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = projects.filter(
    (p) => filter === 'All' || p.category === filter
  );

  return (
    <div className="p-8 md:p-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-dark-base shadow-[0_0_15px_rgba(120,204,109,0.4)] mr-4">
            <Palette size={20} />
          </div>
          <h2 className="text-2xl font-bold text-white">
            Recent <span className="text-primary">Works</span>
          </h2>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={clsx(
                'px-4 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap',
                filter === cat
                  ? 'bg-primary text-black shadow-[0_0_15px_rgba(120,204,109,0.3)]'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={project.id}
              className="group relative rounded-xl overflow-hidden bg-[#15161f] border border-white/5 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(120,204,109,0.15)] transition-all duration-300 h-72"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover opacity-70 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-base/95 via-dark-base/80 to-transparent flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 rounded border border-primary/20 backdrop-blur-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                    <p className="text-gray-300 text-sm line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {project.desc}
                    </p>
                    <div className="flex gap-3 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150 pb-1">
                      <button className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white hover:text-primary transition-colors">
                        View Project <Eye size={14} />
                      </button>
                      <button className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white hover:text-primary transition-colors">
                        Code <Code size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
