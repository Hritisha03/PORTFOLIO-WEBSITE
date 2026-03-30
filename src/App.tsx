import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Globe, 
  Terminal,
  ChevronRight,
  Menu,
  X,
  Brain,
  Layout,
  Wrench,
  Database,
  Layers,
  Settings,
  BarChart3,
  FileCode,
  Smartphone,
  Palette,
  GitBranch,
  Monitor,
  Server,
  FileJson,
  FileText,
  Download,
  Printer
} from 'lucide-react';

// --- Types ---
interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  image: string;
}

interface Skill {
  name: string;
  level: number;
  icon: React.ReactNode;
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    title: "Netflix Review Analyzer - NLP Text Classification Pipeline",
    description: "Designed and implemented an end-to-end NLP pipeline on a kaggle Netflix user review dataset. Applied core NLP techniques including tokenization, stopword removal, and stemming. Conducted EDA to extract dominant sentiment signals.",
    tags: ["Python", "NLTK", "scikit-learn", "Pandas", "Matplotlib"],
    link: "https://github.com/Hritisha03/Netflix-Review-Analyzer",
    image: ""
  },
  {
    title: "SoilSafe - AI-Based Soil Risk Classification System",
    description: "Led as Project & ML Lead. Architected a supervised ML model to predict soil risk levels from geolocation data. Directed deployment via Flask REST API and overseen integration with a Flutter mobile frontend.",
    tags: ["Python", "scikit-learn", "Flask", "Flutter", "Dart", "REST API"],
    link: "https://github.com/Hritisha03/SoilSafe_app",
    image: ""
  }
];

const SKILLS: Skill[] = [
  { name: "Machine Learning & AI", level: 90, icon: <Cpu className="w-5 h-5" /> },
  { name: "NLP & Text Processing", level: 85, icon: <Brain className="w-5 h-5" /> },
  { name: "Frontend Development", level: 80, icon: <Globe className="w-5 h-5" /> },
  { name: "Data Engineering", level: 85, icon: <Terminal className="w-5 h-5" /> }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['About', 'Projects', 'Skills', 'Contact'];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-cyber-bg/80 backdrop-blur-md border-b border-white/5 h-20' : 'h-24'}`}>
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-bold tracking-tighter flex items-center gap-2"
        >
          <span className="text-cyber-blue">Hritisha</span>
          <span className="text-cyber-purple"> Choudhury</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-white/60">
          {navItems.map((item) => (
            <motion.a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              whileHover={{ scale: 1.1, color: '#00f2ff' }}
              className="hover:text-cyber-blue transition-colors duration-300"
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            onClick={() => window.dispatchEvent(new CustomEvent('open-resume'))}
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 242, 255, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-cyber-blue hover:text-black transition-all duration-300"
          >
            Resume
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-cyber-blue p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-cyber-bg flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navItems.map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-2xl font-display font-bold uppercase tracking-widest text-white hover:text-cyber-blue transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent('open-resume'));
              }}
              className="px-8 py-3 rounded-full bg-white/5 border border-white/10 text-sm font-bold uppercase tracking-widest hover:bg-cyber-blue hover:text-black transition-all"
            >
              Resume
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const TypingText = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(timer);
        setIsComplete(true);
      }
    }, 100);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <span className="inline-block">
      {displayedText}
      <span className={`inline-block w-[3px] h-[0.8em] bg-cyber-blue ml-1 align-middle ${isComplete ? 'animate-pulse' : ''}`} />
    </span>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyber-blue/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyber-purple/10 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] mb-8 min-h-[1.2em] text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple">
            <TypingText text="hi, hritisha here." />
          </h1>
          
          <p className="text-white/80 text-xl md:text-2xl font-medium mb-12 max-w-3xl leading-relaxed text-justify">
            I’m a third-year Computer Science student at KIIT, focused on AI engineering and building intelligent systems that turn real-world problems into scalable solutions.
          </p>
          
          <div className="flex flex-wrap gap-6">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 242, 255, 0.5)', y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-cyber-blue text-black font-bold uppercase tracking-widest text-sm rounded-lg shadow-[0_0_20px_rgba(0,242,255,0.3)]"
            >
              View Work
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)', y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-sm rounded-lg hover:bg-white/10 transition-colors"
            >
              Get in Touch
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-bold text-cyber-blue uppercase tracking-[0.3em] mb-4">About Me</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-8">A GLIMPSE INTO <br /> MY JOURNEY</h3>
          
          <div className="space-y-6 text-white/70 leading-relaxed text-lg">
            <p>
              I’m a Computer Science undergraduate at KIIT (graduating May 2027) with practical experience in machine learning and AI-powered application development. I have independently built and deployed ML classification models on real-world datasets, focusing on making complex outputs usable for non-technical users.
            </p>
            <p>
              My expertise lies in designing end-to-end NLP pipelines and building AI-based classification systems. I’m actively expanding my knowledge in Deep Learning, Generative AI, and Large Language Models (LLMs) to stay at the forefront of intelligent system development.
            </p>
            <p>
              Beyond AI, I have experience as a Frontend Developer, having worked on collaborative study platforms and implemented gamification features in agile environments. I enjoy the intersection of clean UI design and powerful backend intelligence.
            </p>
            <p>
              I am currently seeking a Machine Learning Engineer or AI Engineer role where I can apply my skills in NLP, model evaluation, and feature engineering to solve complex professional challenges.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden neon-border-purple aspect-[4/5]">
            <img 
              src="https://picsum.photos/seed/about-hritisha/800/1000" 
              alt="Hritisha" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-cyber-purple/10 group-hover:bg-transparent transition-all duration-500" />
          </div>
          {/* Decorative frame */}
          <div className="absolute inset-0 border-2 border-cyber-purple rounded-2xl translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-all duration-300" />
        </motion.div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-32 bg-cyber-dark/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-sm font-bold text-cyber-blue uppercase tracking-[0.3em] mb-4">Selected Works</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">PROJECT ARCHIVE</h3>
          </div>
          <p className="text-white/40 max-w-xs text-sm">
            A collection of experimental builds and production-ready systems.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white/5 rounded-xl p-6 border border-white/10 hover:border-cyber-blue/50 transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <motion.span 
                      key={tag} 
                      whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 242, 255, 0.1)', color: '#00f2ff' }}
                      className="text-[9px] font-mono text-cyber-blue/70 uppercase tracking-wider px-2 py-0.5 rounded bg-cyber-blue/5 border border-cyber-blue/10 cursor-default transition-colors"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
                <h4 className="text-lg font-bold mb-2 group-hover:text-cyber-blue transition-colors">{project.title}</h4>
                <p className="text-white/50 text-xs mb-6 leading-relaxed">{project.description}</p>
              </div>
              <motion.a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ x: 5, color: '#ffffff' }}
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-cyber-blue hover:text-white transition-colors"
              >
                View on GitHub <Github className="w-3 h-3" />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WorkingOn = () => {
  return (
    <section id="working-on" className="py-32 bg-cyber-dark/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-bold text-cyber-blue uppercase tracking-[0.3em] mb-4">Current Focus</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight">What I'm Working On .....</h3>
        </div>
        
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-cyber-purple/50 transition-all duration-500 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Cpu className="w-12 h-12 text-cyber-purple" />
            </div>
            <h4 className="text-2xl font-display font-bold mb-6 text-cyber-purple tracking-wide">AI Study Companion</h4>
            <ul className="space-y-4 text-white/70 leading-relaxed">
              <li className="flex items-start gap-4">
                <div className="mt-2 w-2 h-2 rounded-full bg-cyber-purple shadow-[0_0_10px_rgba(188,19,254,0.5)] shrink-0" />
                <span className="text-lg">Building a retrieval-augmented AI system for context-aware academic assistance.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const techStack = [
    {
      category: "Machine Learning & AI",
      icon: <Brain className="w-5 h-5 text-cyber-blue" />,
      items: [
        { name: "Supervised Learning", icon: <Cpu className="w-4 h-4" /> },
        { name: "Classification & Regression", icon: <Layers className="w-4 h-4" /> },
        { name: "NLP (TF-IDF, Tokenization)", icon: <FileText className="w-4 h-4" /> },
        { name: "Model Evaluation", icon: <BarChart3 className="w-4 h-4" /> },
        { name: "Feature Engineering", icon: <Settings className="w-4 h-4" /> }
      ]
    },
    {
      category: "Library & Tools",
      icon: <Wrench className="w-5 h-5 text-cyber-purple" />,
      items: [
        { name: "scikit-learn", icon: <Cpu className="w-4 h-4" /> },
        { name: "NumPy & Pandas", icon: <Database className="w-4 h-4" /> },
        { name: "Matplotlib", icon: <BarChart3 className="w-4 h-4" /> },
        { name: "NLTK", icon: <FileText className="w-4 h-4" /> },
        { name: "Flask", icon: <Server className="w-4 h-4" /> }
      ]
    },
    {
      category: "Languages & Deployment",
      icon: <Code2 className="w-5 h-5 text-cyber-blue" />,
      items: [
        { name: "Python", icon: <Terminal className="w-4 h-4" /> },
        { name: "JavaScript", icon: <FileJson className="w-4 h-4" /> },
        { name: "Java", icon: <Cpu className="w-4 h-4" /> },
        { name: "Git & GitHub", icon: <GitBranch className="w-4 h-4" /> },
        { name: "VS Code", icon: <Monitor className="w-4 h-4" /> }
      ]
    },
    {
      category: "Currently Learning",
      icon: <Layers className="w-5 h-5 text-cyber-purple" />,
      items: [
        { name: "Deep Learning", icon: <Cpu className="w-4 h-4" /> },
        { name: "Neural Networks", icon: <Brain className="w-4 h-4" /> },
        { name: "TensorFlow", icon: <Settings className="w-4 h-4" /> },
        { name: "Generative AI", icon: <Cpu className="w-4 h-4" /> },
        { name: "LLMs", icon: <Brain className="w-4 h-4" /> }
      ]
    }
  ];

  return (
    <section id="skills" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div>
            <h2 className="text-sm font-bold text-cyber-purple uppercase tracking-[0.3em] mb-4">Core Competencies</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-8">TECHNICAL <br /> STACK</h3>
            <p className="text-white/60 mb-12 max-w-md leading-relaxed">
              Constantly evolving with the digital landscape, I focus on building scalable, performant, and secure applications using modern technologies.
            </p>
            
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.15
                  }
                }
              }}
              className="space-y-8"
            >
              {SKILLS.map((skill, index) => (
                <motion.div 
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 }
                  }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <motion.div 
                      whileHover={{ scale: 1.1, x: 5 }}
                      className="flex items-center gap-3"
                    >
                      <span className="text-cyber-purple">{skill.icon}</span>
                      <span className="text-sm font-bold uppercase tracking-wider">{skill.name}</span>
                    </motion.div>
                    <span className="text-xs font-mono text-white/40">{skill.level}%</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-cyber-purple to-cyber-blue relative"
                    >
                      <motion.div
                        animate={{
                          x: ["0%", "100%"],
                          opacity: [0, 1, 0]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                        className="absolute top-0 left-0 w-20 h-full bg-white/20 blur-sm"
                      />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          <div className="space-y-12">
            {techStack.map((stack, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.08,
                      delayChildren: i * 0.1
                    }
                  }
                }}
                className="space-y-6"
              >
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, x: -10 },
                    show: { opacity: 1, x: 0 }
                  }}
                  className="flex items-center gap-3"
                >
                  {stack.icon}
                  <h4 className="text-lg font-display font-bold uppercase tracking-widest text-white/90">
                    {stack.category}
                  </h4>
                </motion.div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {stack.items.map((item, j) => (
                    <motion.div
                      key={j}
                      variants={{
                        hidden: { opacity: 0, scale: 0.9, y: 10 },
                        show: { opacity: 1, scale: 1, y: 0 }
                      }}
                      whileHover={{ scale: 1.02, x: 5, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                      className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyber-blue/30 transition-all duration-300 group"
                    >
                      <span className="text-cyber-blue group-hover:text-cyber-purple transition-colors">
                        {item.icon}
                      </span>
                      <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">
                        {item.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-cyber-dark/50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-blue/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-sm font-bold text-cyber-blue uppercase tracking-[0.3em] mb-4">Get in Touch</h2>
        <h3 className="text-5xl md:text-7xl font-display font-bold mb-12">LET'S BUILD THE FUTURE</h3>
        
        <div className="flex flex-col items-center gap-8">
          <motion.a 
            href="mailto:choudhuryhritisha03@gmail.com" 
            whileHover={{ scale: 1.05, color: '#00f2ff' }}
            className="text-2xl md:text-4xl font-display font-bold hover:text-cyber-blue transition-colors underline decoration-cyber-blue/30 underline-offset-8"
          >
            choudhuryhritisha03@gmail.com
          </motion.a>
          
          <div className="flex gap-6">
            {[
              { icon: <Github />, label: 'Github', url: 'https://github.com/Hritisha03' },
              { icon: <Twitter />, label: 'Twitter', url: '#' },
              { icon: <Linkedin />, label: 'Linkedin', url: '#' },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.url}
                whileHover={{ y: -8, scale: 1.1, color: '#00f2ff', borderColor: 'rgba(0, 242, 255, 0.5)', boxShadow: '0 0 15px rgba(0, 242, 255, 0.2)' }}
                whileTap={{ scale: 0.9 }}
                className="p-4 rounded-full bg-white/5 border border-white/10 text-white/60 transition-all"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xs font-mono text-white/30 uppercase tracking-widest">
          © 2026 HRITISHA CHOUDHURY // KIIT CS '27
        </div>
        <div className="flex items-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
          <a href="#" className="hover:text-cyber-blue transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cyber-blue transition-colors">Terms of Service</a>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            System Online
          </div>
        </div>
      </div>
    </footer>
  );
};

const ResumePanel = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          
          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[600px] lg:w-[800px] bg-cyber-bg border-l border-white/10 z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-cyber-dark/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyber-blue/10 text-cyber-blue">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-display font-bold tracking-tight">RESUME PREVIEW</h3>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/60 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Content - The Resume Viewer */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-zinc-900/30">
              <div className="max-w-[700px] mx-auto bg-white text-black p-8 md:p-12 shadow-2xl rounded-sm min-h-[1000px] font-sans">
                {/* Resume Header */}
                <div className="text-center border-b-[1.5px] border-black pb-6 mb-6">
                  <h1 className="text-4xl font-bold tracking-tight mb-2">Hritisha Choudhury</h1>
                  <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-gray-700">
                    <span>Bhubaneswar, India</span>
                    <span>|</span>
                    <a href="mailto:choudhuryhritisha03@gmail.com" className="hover:underline">choudhuryhritisha03@gmail.com</a>
                    <span>|</span>
                    <a href="https://github.com/Hritisha03" target="_blank" rel="noreferrer" className="hover:underline">github.com/Hritisha03</a>
                    <span>|</span>
                    <a href="https://linkedin.com/in/hritisha-choudhury" target="_blank" rel="noreferrer" className="hover:underline">linkedin.com/in/hritisha-choudhury</a>
                  </div>
                  <p className="mt-3 text-sm font-medium text-gray-600">
                    Portfolio: hritisha-choudhury.vercel.app
                  </p>
                </div>

                {/* Summary */}
                <section className="mb-6">
                  <h2 className="text-md font-bold uppercase tracking-wider border-b border-black mb-2 pb-0.5">Summary</h2>
                  <p className="text-[13px] leading-relaxed text-gray-800">
                    Computer Science undergraduate at KIIT (graduating May 2027) with practical experience in machine learning and AI-powered application development. Independently built and deployed ML classification models on real-world datasets. Actively expanding knowledge in Deep Learning, Generative AI, and Large Language Models (LLMs). Seeking a Machine Learning Engineer or AI Engineer role to apply and grow these skills in a professional environment.
                  </p>
                </section>

                {/* Education */}
                <section className="mb-6">
                  <h2 className="text-md font-bold uppercase tracking-wider border-b border-black mb-2 pb-0.5">Education</h2>
                  <div className="mb-2">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-[14px]">Bachelor of Technology (B.Tech) - Computer Science</h3>
                      <span className="text-[12px] font-medium">Expected: May 2027</span>
                    </div>
                    <p className="text-[13px] italic text-gray-700">Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar, India</p>
                    <p className="text-[12px] text-gray-800 mt-1">
                      <span className="font-semibold">Relevant coursework:</span> Machine Learning, Data Structures and Algorithms, Database Management Systems (DBMS), Operating Systems, Application Development.
                    </p>
                  </div>
                </section>

                {/* Projects */}
                <section className="mb-6">
                  <h2 className="text-md font-bold uppercase tracking-wider border-b border-black mb-2 pb-0.5">Projects</h2>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h3 className="font-bold text-[14px]">Netflix Review Analyzer - NLP Text Classification Pipeline</h3>
                        <span className="text-[11px] italic">GitHub</span>
                      </div>
                      <p className="text-[12px] text-gray-600 mb-1">Tech Stack: Python, NLTK, scikit-learn, Pandas, Matplotlib</p>
                      <ul className="list-disc ml-4 text-[12px] space-y-0.5 text-gray-800">
                        <li>Designed and implemented an end-to-end NLP pipeline on a kaggle Netflix user review dataset — covering data ingestion, text preprocessing, feature extraction, and analysis.</li>
                        <li>Applied core NLP techniques including tokenization, stopword removal, and stemming.</li>
                        <li>Conducted exploratory data analysis (EDA) to extract dominant sentiment signals and high-frequency keyword clusters; produced interpretable visualizations using Matplotlib.</li>
                      </ul>
                    </div>
                    <div>
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h3 className="font-bold text-[14px]">SoilSafe - AI-Based Soil Risk Classification System</h3>
                        <span className="text-[11px] italic">GitHub</span>
                      </div>
                      <p className="text-[12px] text-gray-600 mb-1">Project Lead & Machine Learning Lead | Tech Stack: Python, scikit-learn, Flask, Flutter, Dart, REST API</p>
                      <ul className="list-disc ml-4 text-[12px] space-y-0.5 text-gray-800">
                        <li>Led the project end-to-end as Project Lead and ML Lead; architected and built a supervised machine learning classification model to predict soil risk levels (Low, Medium, High) from geolocation-based input features collected from flood-prone regions.</li>
                        <li>Performed data preprocessing and feature engineering on geolocation data; trained and evaluated multiple classifiers to select the best-performing model based on classification metrics.</li>
                        <li>Directed deployment strategy by building a Flask REST API to serve live model predictions and overseeing its integration with a Flutter mobile frontend, gaining hands-on experience in ML model deployment and API design.</li>
                        <li>Designed the end-user interface to surface AI-generated risk assessments in plain, accessible language — practising the principle of making ML outputs usable for non-technical users.</li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Experience */}
                <section className="mb-6">
                  <h2 className="text-md font-bold uppercase tracking-wider border-b border-black mb-2 pb-0.5">Experience</h2>
                  <div>
                    <div className="flex justify-between items-baseline mb-0.5">
                      <h3 className="font-bold text-[14px]">Frontend Developer - Team Member</h3>
                      <span className="text-[12px] font-medium">Smart India Hackathon (SIH) Internal Round</span>
                    </div>
                    <p className="text-[13px] italic text-gray-700 mb-1">KIIT | Project: StudyHive</p>
                    <ul className="list-disc ml-4 text-[12px] space-y-0.5 text-gray-800">
                      <li>Participated in the internal SIH selection round at KIIT; worked in a cross-functional team to design and develop StudyHive, a real-time collaborative study platform with multiplayer study rooms.</li>
                      <li>Implemented frontend UI components and gamification features including XP-based reward system and streak tracking; applied agile development practices.</li>
                      <li>Delivered a working software prototype and presented the solution to an internal judging panel, practising technical communication and product demonstration skills.</li>
                    </ul>
                  </div>
                </section>

                {/* Skills */}
                <section className="mb-6">
                  <h2 className="text-md font-bold uppercase tracking-wider border-b border-black mb-2 pb-0.5">Skills</h2>
                  <div className="grid grid-cols-1 gap-y-1.5 text-[12px]">
                    <p><span className="font-bold">Programming Languages:</span> Python, JavaScript, Java</p>
                    <p><span className="font-bold">Machine Learning & AI:</span> Supervised Learning, Classification, Regression, NLP(TF-IDF, Tokenization, Text Processing), Model Evaluation, Feature Engineering</p>
                    <p><span className="font-bold">Currently Learning:</span> Deep Learning, Neural Networks, TensorFlow, Generative AI, Large Language Models (LLMs)</p>
                    <p><span className="font-bold">Library & Tools:</span> scikit-learn, NumPy, Pandas, Matplotlib, NLTK</p>
                    <p><span className="font-bold">Deployment and Tools:</span> Git, GitHub, VS Code</p>
                    <p><span className="font-bold">Concepts:</span> Object-Oriented Programming (OOP), Algorithms, Software Development Life Cycle (SDLC), Agile</p>
                  </div>
                </section>

                {/* Additional Information */}
                <div className="grid grid-cols-2 gap-8">
                  <section>
                    <h2 className="text-md font-bold uppercase tracking-wider border-b border-black mb-2 pb-0.5">Languages</h2>
                    <ul className="text-[12px] space-y-0.5 text-gray-800">
                      <li>English (Proficient)</li>
                      <li>Hindi (Native)</li>
                      <li>Assamese (Native)</li>
                    </ul>
                  </section>
                  <section>
                    <h2 className="text-md font-bold uppercase tracking-wider border-b border-black mb-2 pb-0.5">Interests</h2>
                    <ul className="text-[12px] space-y-0.5 text-gray-800">
                      <li>Artificial Intelligence</li>
                      <li>Machine Learning</li>
                      <li>Natural Language Processing</li>
                      <li>Generative AI</li>
                      <li>Open Source</li>
                    </ul>
                  </section>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const handleOpenResume = () => setIsResumeOpen(true);
    window.addEventListener('open-resume', handleOpenResume);
    return () => window.removeEventListener('open-resume', handleOpenResume);
  }, []);

  return (
    <div className="relative selection:bg-cyber-blue/30 selection:text-white">
      <div className="scanline" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <WorkingOn />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <ResumePanel isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
