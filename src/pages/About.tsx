import { User, Brain, Database, Workflow } from 'lucide-react';

export default function About() {
  return (
    <div className="p-8 md:p-12">
      <div className="flex items-center mb-10 pb-4 border-b border-white/10">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-dark-base shadow-[0_0_15px_rgba(120,204,109,0.4)] mr-4">
          <User size={20} />
        </div>
        <h2 className="text-2xl font-bold text-white">
          About <span className="text-primary">Me</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-10 mb-12">
        <div className="text-gray-300 leading-relaxed font-light text-sm md:text-base space-y-6">
          <p className="font-medium text-white text-lg">
            Machine Learning Engineer with a robust foundation in Mathematics and a proven track record of deploying end-to-end AI ecosystems.
          </p>
          
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-primary mt-1">•</span>
              <p>
                <strong className="text-white font-medium">MLOps & Infrastructure:</strong> Expert in FastAPI, Docker, n8n, and scaling AI infrastructure including vLLM-powered web crawlers.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="text-primary mt-1">•</span>
              <p>
                <strong className="text-white font-medium">Generative AI:</strong> Building secure RAG-based chatbots with anti-jailbreak protocols and high-precision document authentication.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="text-primary mt-1">•</span>
              <p>
                <strong className="text-white font-medium">Data Engineering:</strong> Large-scale data integration using PostgreSQL and S3 for enterprise-grade applications.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { label: 'Residence', value: 'South Jakarta, Indonesia' },
            { label: 'Freelance', value: 'Available', isAvailable: true },
            { label: 'Address', value: 'Setiabudi, South Jakarta' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex justify-between items-center p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <span className="bg-primary/10 px-2 py-1 text-primary text-xs font-bold rounded uppercase tracking-wider border border-primary/20">
                {item.label}
              </span>
              <span className="text-gray-200 text-sm font-medium flex items-center gap-1">
                {item.isAvailable && (
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                )}
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-14">
        <h3 className="text-lg font-bold text-white mb-6 border-l-4 border-primary pl-4">
          My Services
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              icon: Brain,
              title: 'AI/ML Engineering',
              desc: 'Deep Learning (TensorFlow, PyTorch), Computer Vision, NLP, and RAG Document systems.',
            },
            {
              icon: Workflow,
              title: 'Automation & Integration',
              desc: 'n8n Workflow Automation API, Webhook integration, and Message Broker (RabbitMQ) setup.',
            },
            {
              icon: Database,
              title: 'Data Engineering',
              desc: 'Big Data Processing (9M+ records), PostgreSQL, Vector Databases, AWS S3, and ETL Pipelines.',
            },
            {
              icon: User,
              title: 'MLOps',
              desc: 'End-to-end deployment using FastAPI, Docker, and scalable inference optimization with vLLM.',
            },
          ].map((service) => (
            <div
              key={service.title}
              className="bg-white/[0.03] border border-white/5 p-6 rounded-xl transition-all duration-300 hover:translate-y-[-4px] hover:shadow-lg hover:shadow-primary/5 group"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-800 to-black border border-white/5 flex items-center justify-center mb-4 group-hover:border-primary/50 transition-colors">
                <service.icon
                  size={24}
                  className="text-primary group-hover:scale-110 transition-transform"
                />
              </div>
              <h4 className="text-white font-bold mb-2">{service.title}</h4>
              <p className="text-gray-400 text-xs leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-white mb-6 border-l-4 border-primary pl-4">
          Technical Skills
        </h3>
        <div className="bg-white/[0.03] border border-white/5 p-8 rounded-xl">
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
            {[
              { skill: 'Python / ML Libraries', pct: 100 },
              { skill: 'MLOps (Docker/FastAPI)', pct: 90 },
              { skill: 'Data Engineering (SQL/S3)', pct: 85 },
              { skill: 'Automation (n8n)', pct: 95 },
            ].map((item) => (
              <div key={item.skill} className="group">
                <div className="flex justify-between mb-2">
                  <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">
                    {item.skill}
                  </span>
                  <span className="text-xs font-bold text-primary">{item.pct}%</span>
                </div>
                <div className="h-2 bg-black/40 w-full rounded-full overflow-hidden border border-white/5">
                  <div
                    className="h-full bg-gradient-to-r from-primary/60 to-primary rounded-full relative group-hover:shadow-[0_0_12px_rgba(120,204,109,0.6)] transition-all duration-500"
                    style={{ width: `${item.pct}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
