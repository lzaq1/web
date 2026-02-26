import { Briefcase, GraduationCap, Award, Calendar } from 'lucide-react';

const experience = [
  {
    role: 'Machine Learning Engineer',
    company: 'PT. Aneka Search Indonesia',
    period: '2025 - Present',
    desc: 'Design and deployment of secure, production-grade RAG systems with anti-jailbreak protocols. Building high-precision AI applications and intelligent chatbots. Full lifecycle AI system development using FastAPI, Docker, and vLLM. Advanced data intelligence and large-scale web crawling.',
  },
  {
    role: 'AI Engineer',
    company: 'Project Independent',
    period: '2023 - 2025',
    desc: 'Achieved 95% model accuracy in a banking ML model for deposit prediction (750K users). Built 30+ n8n workflows for automation, including SQL operations and API integrations. Reduced processing time by 80% through automated ML pipelines.',
  },
  {
    role: 'Lead Data Analyst',
    company: 'Malang Government Regency',
    period: 'Jun 2020 - Jul 2020',
    desc: 'Led a team of 3 analysts to process 300K+ public service records. Implemented automated reporting systems reducing manual workload by 60%. Coordinated with stakeholders for 100% on-time delivery.',
  },
];

const education = [
  {
    degree: 'Bachelor’s Degree',
    school: 'Brawijaya University',
    period: '08/2017 - 01/2022',
    desc: 'GPA: 3.43/4.00. TOEFL: 500.',
  },
];

const certifications = [
  {
    title: 'IBM Generative AI Engineering',
    issuer: 'Coursera',
    date: 'Aug 2025',
    icon: 'code',
    credentialLink: 'https://www.coursera.org/account/accomplishments/professional-cert/YBKACUQ3CAWS', // Add your credential link here
  },
  {
    title: 'Developing AI Applications with Python and Flask',
    issuer: 'Coursera',
    date: '24 July 2025',
    icon: 'code',
    credentialLink: 'https://www.coursera.org/account/accomplishments/verify/DY4MPS2JM6EX', // Add your credential link here
  },
  {
    title: 'Machine Learning with Python',
    issuer: 'Coursera',
    date: 'Jul 2025',
    icon: 'code',
    credentialLink: 'https://www.coursera.org/account/accomplishments/verify/6YWQPNHGP1IB', // Add your credential link here
  },
  {
    title: 'Google Data Analytics',
    issuer: 'Coursera',
    date: 'May 2025',
    icon: 'search',
    credentialLink: 'https://www.coursera.org/account/accomplishments/professional-cert/ZYJZCAK09WCZ', // Add your credential link here
  },
  {
    title: 'The Data Analyst Course',
    issuer: 'Udemy',
    date: '2022',
    icon: 'grid_view',
    credentialLink: '', // Add your credential link here
  },
  {
    title: 'IBM Data Analysis with Python',
    issuer: 'Coursera',
    date: '26 July 2025',
    icon: 'grid_view',
    credentialLink: 'https://www.coursera.org/account/accomplishments/verify/BNK8Q285DVJM', // Add your credential link here
  },
  {
    title: 'Introduction to Deep Learning & Neural Networks with Keras',
    issuer: 'Coursera',
    date: '30 July 2025',
    icon: 'grid_view',
    credentialLink: 'https://www.coursera.org/account/accomplishments/verify/1GT8UIUY0P20', // Add your credential link here
  },
  
];

export default function Resume() {
  return (
    <div className="p-8 md:p-12">
      <div className="flex items-center mb-10 pb-4 border-b border-white/10">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-dark-base shadow-[0_0_15px_rgba(120,204,109,0.4)] mr-4">
          <Briefcase size={20} />
        </div>
        <h2 className="text-2xl font-bold text-white">Resume</h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Experience Column */}
        <div>
          <div className="flex items-center mb-6">
            <Briefcase className="text-primary mr-2" size={20} />
            <h3 className="text-xl font-bold text-white">Experience</h3>
          </div>

          <div className="relative border-l border-white/10 ml-3 space-y-8 pb-8">
            {experience.map((item, index) => (
              <div key={index} className="relative pl-8 group">
                <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-dark-base border-2 border-primary shadow-[0_0_10px_rgba(120,204,109,0.6)] group-hover:scale-125 transition-transform" />
                <span className="inline-block px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider mb-2">
                  {item.period}
                </span>
                <h4 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                  {item.role}
                </h4>
                <p className="text-sm text-gray-400 mb-2">{item.company}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div>
          <div className="flex items-center mb-6">
            <GraduationCap className="text-primary mr-2" size={20} />
            <h3 className="text-xl font-bold text-white">Education</h3>
          </div>

          <div className="relative border-l border-white/10 ml-3 space-y-8 pb-8">
            {education.map((item, index) => (
              <div key={index} className="relative pl-8 group">
                <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-dark-base border-2 border-primary shadow-[0_0_10px_rgba(120,204,109,0.6)] group-hover:scale-125 transition-transform" />
                <span className="inline-block px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider mb-2">
                  {item.period}
                </span>
                <h4 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                  {item.degree}
                </h4>
                <p className="text-sm text-gray-400 mb-2">{item.school}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications Section */}
      <div className="mt-12 pt-12 border-t border-white/10">
        <div className="flex items-center mb-8">
          <Award className="text-primary mr-2" size={20} />
          <h3 className="text-xl font-bold text-white">Certifications</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white/[0.03] border border-white/5 p-6 rounded-xl hover:border-primary/50 hover:shadow-[0_0_15px_rgba(120,204,109,0.15)] transition-all group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center shrink-0">
                  <Award className="text-black" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg leading-tight group-hover:text-primary transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-gray-400 text-xs mt-1">{cert.issuer}</p>
                </div>
              </div>
              <div className="flex justify-between items-end border-t border-white/10 pt-4 mt-2">
                <span className="text-xs text-gray-500 font-mono flex items-center gap-1">
                  <Calendar size={12} /> {cert.date}
                </span>
                {cert.credentialLink && (
                  <a
                    href={cert.credentialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-primary hover:text-white uppercase tracking-wider flex items-center gap-1 transition-colors"
                  >
                    View Credential
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
