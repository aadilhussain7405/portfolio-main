import { useState, useRef, useEffect } from 'react';
import { Github, ExternalLink, Code2, Cpu, Database } from 'lucide-react';
import { gsap } from 'gsap';
import use3DTilt from '../hooks/use3DTilt';

export default function Projects() {
  // 1. Projects Data mapping from Aadil's CV
  const projectsData = [
    {
      title: 'Heart Rate Detection System',
      category: 'PYTHON',
      description: 'A real-time, hardware-free heart rate monitor using only a smartphone camera as the sensor input. Processes raw photoplethysmography (PPG) signals frame-by-frame and filters noise using signal processing pipelines.',
      tags: ['Python', 'Signal Processing', 'Biomedical', 'PPG signals', 'Noise filtering'],
      github: 'https://github.com/12345678-commit',
      live: null,
      mockupGrad: 'from-[#00ff87]/20 to-[#6366f1]/20',
      icon: Cpu,
      bullets: [
        'Processed raw photoplethysmography (PPG) signals extracted frame-by-frame from fingertip video using Python.',
        'Implemented a full signal processing pipeline: noise filtering, peak detection, and frequency-domain BPM calculation.',
        'Applied biomedical signal analysis principles to solve a domain-specific engineering problem end-to-end.'
      ]
    },
    {
      title: 'Smart Expense Tracker',
      category: 'JAVA',
      description: 'A full-featured expense management application supporting complete CRUD operations. Designed with a modular OOP codebase separating data models, business logic, and command-line interfaces.',
      tags: ['Java', 'OOP', 'Data Structures', 'ArrayList', 'CLI', 'CRUD Operations'],
      github: 'https://github.com/12345678-commit',
      live: null,
      mockupGrad: 'from-[#6366f1]/25 to-pink-500/20',
      icon: Database,
      bullets: [
        'Architected a modular OOP codebase with separate classes for data models, business logic, and user interface.',
        'Leveraged ArrayList for dynamic in-memory storage; implemented category filtering and date-sorted retrieval.',
        'Delivered a menu-driven CLI with input validation and descriptive error handling for robust user experience.'
      ]
    },
    {
      title: 'Full-Stack Portfolio Project',
      category: 'WEB',
      description: 'A modern web application built with React and Node.js. It features a modular structure, clean component routing, states, and connects to databases to demonstrate full-stack capabilities.',
      tags: ['React', 'Node.js', 'Express', 'JavaScript', 'Database', 'TailwindCSS'],
      github: 'https://github.com/12345678-commit',
      live: null,
      mockupGrad: 'from-blue-600/20 to-[#00ff87]/20',
      icon: Code2,
      bullets: [
        'Building interactive interfaces using components, state management, and props in React.',
        'Designing Express routing APIs for client-server communication.',
        'Integrating data storage and queries using SQL and DBMS principles.'
      ]
    }
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const consoleRef = useRef(null);
  const selectedProject = projectsData[activeIdx];

  // 3D Tilt hook for the project dashboard console
  use3DTilt(consoleRef, { max: 4, scale: 1.005, speed: 400 });

  // Animate Console on project change
  useEffect(() => {
    if (consoleRef.current) {
      // Swipe animation effect
      gsap.fromTo(consoleRef.current.querySelector('.console-detail-wrap'),
        { opacity: 0, x: 25 },
        { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, [activeIdx]);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#090d16] border-b border-white/5">
      {/* Background glow */}
      <div className="absolute right-0 top-1/4 w-[350px] h-[350px] rounded-full bg-cyber-purple/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shadow-neon-cyan animate-ping" />
            <span className="font-mono text-xs text-cyber-cyan uppercase tracking-widest">// 03. Operations</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white uppercase tracking-tight">
            Systems Portfolio
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-cyber-cyan to-transparent mt-3" />
        </div>

        {/* Dashboard Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Selector List (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-4 w-full">
            <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1 select-none">
              Select Console Node //
            </div>
            
            <div className="flex flex-col gap-3">
              {projectsData.map((project, idx) => {
                const ProjectIcon = project.icon;
                const isActive = activeIdx === idx;
                
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`text-left p-5 rounded-md border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-cyber-cyan/10 to-transparent border-cyber-cyan shadow-neon-cyan'
                        : 'bg-black/20 border-white/5 hover:border-white/15 hover:bg-black/30'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2.5 rounded transition-all duration-300 ${
                        isActive 
                          ? 'bg-cyber-cyan/10 text-cyber-cyan' 
                          : 'bg-cyber-gray text-gray-500 group-hover:text-white'
                      }`}>
                        <ProjectIcon className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className={`font-heading font-bold text-sm tracking-wide transition-colors ${
                          isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'
                        }`}>
                          {project.title}
                        </span>
                        <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    
                    {/* Active glowing indicator */}
                    <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      isActive ? 'bg-cyber-cyan shadow-neon-cyan scale-125' : 'bg-transparent'
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Holographic Preview Console (8 Columns) */}
          <div className="lg:col-span-8 w-full">
            <div 
              ref={consoleRef}
              className="glass-card rounded-md border border-white/5 hover:border-cyber-cyan/15 transition-all duration-300 shadow-[0_4px_30px_rgba(9,13,22,0.5)] overflow-hidden bg-black/10 select-none w-full"
            >
              {/* Console Window Top Titlebar */}
              <div className="bg-[#111827] px-5 py-3.5 flex items-center justify-between border-b border-white/5 font-mono text-[10px] text-gray-500">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shadow-neon-cyan animate-pulse" />
                  <span>PREVIEW_CONSOLE://NODE_{activeIdx + 1}</span>
                </div>
                <span className="text-[9px] uppercase tracking-wider font-bold text-cyber-purple-light">SYSTEM_CONNECTED</span>
              </div>

              {/* Console Details Wrap */}
              <div className="console-detail-wrap">
                
                {/* 1. Graphic Tech Mockup */}
                <div className={`h-40 relative overflow-hidden flex items-center justify-center border-b border-white/5 bg-gradient-to-br ${selectedProject.mockupGrad}`}>
                  {/* Grid overlay */}
                  <div className="absolute inset-0 cyber-grid opacity-20" />
                  <div className="absolute w-28 h-28 rounded-full bg-white/5 blur-2xl animate-aurora" />

                  {/* Circuit Board Layout Elements */}
                  <div className="relative z-10 w-full px-8 flex justify-between items-center text-white/50">
                    <div className="border border-white/10 bg-black/75 backdrop-blur-md px-5 py-4 rounded-md shadow-2xl flex flex-col gap-2.5 w-full max-w-[240px] border-t-white/5">
                      <div className="flex items-center gap-1.5 border-b border-white/10 pb-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shadow-neon-cyan animate-pulse" />
                        <span className="font-mono text-[8px] tracking-widest text-cyber-cyan uppercase">Diagnostic Node</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="w-full h-1.5 bg-white/5 rounded-sm overflow-hidden relative">
                          <div className="absolute top-0 left-0 w-4/5 h-full bg-cyber-cyan shadow-neon-cyan" />
                        </div>
                        <div className="w-2/3 h-1 bg-white/5 rounded-sm" />
                      </div>
                      <span className="font-mono text-[7px] text-gray-600 tracking-wider">SECURE_CHANNEL_ACTIVE</span>
                    </div>

                    <div className="hidden sm:flex flex-col gap-1 items-end font-mono text-[8px] text-gray-500">
                      <span>LOAD_FACTOR: 0.12</span>
                      <span>BUFFER_STACK: OK</span>
                      <span>FPS: 60.00</span>
                    </div>
                  </div>

                  {/* Corner brackets */}
                  <div className="absolute top-3 left-4 w-3.5 h-3.5 border-t border-l border-white/10" />
                  <div className="absolute top-3 right-4 w-3.5 h-3.5 border-t border-r border-white/10" />
                  <div className="absolute bottom-3 left-4 w-3.5 h-3.5 border-b border-l border-white/10" />
                  <div className="absolute bottom-3 right-4 w-3.5 h-3.5 border-b border-r border-white/10" />
                </div>

                {/* 2. Text Details */}
                <div className="p-6 md:p-8">
                  
                  {/* Category & Title */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[9px] text-cyber-cyan uppercase tracking-[0.2em] border border-cyber-cyan/15 bg-cyber-cyan/5 px-2.5 py-0.5 rounded-full">
                      {selectedProject.category}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-2xl text-white mb-4 uppercase tracking-tight">
                    {selectedProject.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mb-6 font-sans">
                    {selectedProject.description}
                  </p>

                  {/* Key Highlights bullet points */}
                  <div className="flex flex-col gap-3 mb-8 pl-4 border-l-2 border-cyber-purple/20">
                    {selectedProject.bullets.map((bullet, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-300 font-sans leading-relaxed">
                        <span className="text-cyber-purple-light font-bold select-none mt-0.5">▸</span>
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action row (Tags, Links) */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-white/5 pt-6 mt-6">
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag, i) => (
                        <span 
                          key={i} 
                          className="font-mono text-[9px] bg-cyber-gray text-gray-400 px-2.5 py-1 rounded-sm uppercase border border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* GitHub Code link */}
                    <div className="flex items-center gap-3">
                      <a 
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-mono text-xs text-white bg-cyber-gray hover:bg-cyber-cyan hover:text-black border border-white/10 hover:border-cyber-cyan px-4 py-2.5 rounded-sm transition-all duration-300"
                      >
                        <Github className="w-4 h-4" /> Code
                      </a>
                      {selectedProject.live && (
                        <a 
                          href={selectedProject.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 font-mono text-xs text-black bg-cyber-cyan hover:bg-cyber-cyan-light px-4 py-2.5 rounded-sm transition-all duration-300 shadow-neon-cyan hover:shadow-neon-cyan-lg"
                        >
                          Demo <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
