import { useState } from 'react';
import { Palette, Eye, Code, X, ExternalLink, Github } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'motion/react';

const projects = [
  {
    id: 1,
    title: 'Chatbot RAG System',
    category: 'Automation',
    image: 'https://stupid-coffee-cow.myfilebase.com/ipfs/QmWtDoENAY39RweVUw8QEtR4mFPWyMeWwWsYMobu4eR67x',
    tags: ['N8n', 'VLLM', 'OpenAI'],
    desc: 'Building a Retrieval-Augmented Generation system to enhance chatbot responses with real-time data and contextual understanding.',
    link: 'https://github.com/LukmanZak/MLDeveloper/blob/main/Chatbot_RAG_System.ipynb',
    repo: 'https://stupid-coffee-cow.myfilebase.com/ipfs/Qmb71r4kAgcfA7jEYJFi5uC5jF3fMvtcA15pBbaV6nZ95R',
  },
  {
    id: 2,
    title: 'Diarizing Interview',
    category: 'Production',
    image: 'https://stupid-coffee-cow.myfilebase.com/ipfs/QmU9qe3HXqnTmWNLKd1zh46mgZnxZaz4hvazXk8itUvf7M',
    tags: ['Python', 'FastAPI', 'Production'],
    desc: 'Documenting the process of diarizing interview recordings, including data preprocessing, model training, and evaluation metrics for speaker separation.',
    link: 'https://github.com/LukmanZak/MLDeveloper/blob/main/Diarizing%20Interview%20Documentation.ipynb%20-%20Colab.pdf',
    repo: 'https://github.com/LukmanZak/MLDeveloper/blob/main/Diarizing%20Interview%20Documentation.ipynb%20-%20Colab.pdf',
  },
  {
    id: 3,
    title: 'Mouse Hand Detector',
    category: 'ML',
    image: 'https://stupid-coffee-cow.myfilebase.com/ipfs/QmWQWvKbTGQAyde58wwF2hUoyqxcsHXmokf68Fod1WLdmX',
    tags: ['Python', 'Computer Vision', 'ML', 'OpenCV'],
    desc: 'A real-time hand detection system for mouse control using computer vision techniques. The project includes a web interface for visualizing hand movements and controlling the cursor.',
    repo: 'https://github.com/LukmanZak/MLDeveloper/blob/main/mouse.py',
    link: 'https://github.com/LukmanZak/MLDeveloper/blob/main/Mouse%20Detector.pdf',
  },
  {
    id: 4,
    title: 'Virtual Board Hand Recognition',
    category: 'ML',
    image: 'https://stupid-coffee-cow.myfilebase.com/ipfs/QmUP9pzwguvnNX7gr1fjkipibW3PGmJQeXgTt3VT14gzjh',
    tags: ['Python', 'Computer VIsion', 'ML', 'Deep Learning'],
    desc: 'A virtual whiteboard application that uses hand gesture recognition for an interactive drawing experience. Users can draw, erase, and manipulate objects using hand movements.',
    repo: 'https://github.com/LukmanZak/MLDeveloper/blob/main/Papan%20Tulis%20Virtual.py',
    link: 'https://github.com/LukmanZak/MLDeveloper/blob/main/Papan%20Tulis%20Virtual.pdf',
  },
];

const categories = ['All', 'Automation', 'ML', 'Production'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter((p) => p.category === filter);

  return (
    <div className="p-8 md:p-12 relative">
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
                    {project.tags.slice(0, 3).map((tag) => (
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
                      <button 
                        onClick={() => setSelectedProject(project)}
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white hover:text-primary transition-colors"
                      >
                        View Project <Eye size={14} />
                      </button>
                      <a 
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white hover:text-primary transition-colors"
                      >
                        Code <Code size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              layoutId={`project-${selectedProject.id}`}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl bg-dark-surface border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-primary text-white hover:text-black rounded-full transition-colors backdrop-blur-md"
              >
                <X size={20} />
              </button>
              
              <div className="h-64 md:h-80 shrink-0 relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 md:p-8">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary bg-black/50 rounded-full border border-primary/20 backdrop-blur-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-1">
                    {selectedProject.title}
                  </h2>
                  <p className="text-primary font-medium">{selectedProject.category}</p>
                </div>
              </div>

              <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar">
                <div className="prose prose-invert max-w-none">
                  <h3 className="text-xl font-bold text-white mb-4">About Project</h3>
                  <p className="text-gray-300 leading-relaxed mb-8">
                    {selectedProject.desc}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-3 px-6 bg-primary text-dark-base font-bold rounded-xl hover:bg-white transition-colors"
                    >
                      <ExternalLink size={18} /> Documentation
                    </a>
                    <a
                      href={selectedProject.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-3 px-6 bg-white/5 text-white font-bold rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <Github size={18} /> View Code
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
