import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import use3DTilt from '../hooks/use3DTilt';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const terminalRef = useRef(null);
  const codeContentRef = useRef(null);
  
  // Custom 3D Tilt hook for the mock terminal/IDE
  use3DTilt(terminalRef, { max: 5, scale: 1.01 });

  // References for count-up numbers
  const gpaRef = useRef(null);
  const projectsRef = useRef(null);
  const semesterRef = useRef(null);

  // State for active tab in mock IDE
  const [activeTab, setActiveTab] = useState('bio.json');

  useEffect(() => {
    // 1. GSAP Numeric Count Up animations on scroll
    const stats = [
      { ref: gpaRef, endVal: 314, decimals: true },
      { ref: projectsRef, endVal: 2 },
      { ref: semesterRef, endVal: 4 }, // completed 4, currently in 5th
    ];

    const ctx = gsap.context(() => {
      stats.forEach((stat) => {
        if (!stat.ref.current) return;

        gsap.fromTo(stat.ref.current, 
          { textContent: "0" },
          {
            textContent: stat.endVal.toString(),
            duration: 1.8,
            ease: 'power3.out',
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: stat.ref.current,
              start: 'top 90%',
              toggleActions: 'play none none none'
            },
            onUpdate: function() {
              if (stat.ref.current) {
                const val = Math.ceil(this.targets()[0].textContent);
                if (stat.decimals) {
                  stat.ref.current.innerHTML = (val / 100).toFixed(2);
                } else {
                  stat.ref.current.innerHTML = val;
                }
              }
            }
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  // Animate tab content transitions in mock IDE
  useEffect(() => {
    if (codeContentRef.current) {
      gsap.fromTo(codeContentRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, [activeTab]);

  // Render content depending on active tab
  const renderTabContent = () => {
    switch(activeTab) {
      case 'bio.json':
        return (
          <>
            <div><span className="text-pink-500">const</span> <span className="text-blue-400">developer</span> = &#123;</div>
            <div className="pl-6 mt-1"><span className="text-gray-400">"name":</span> <span className="text-yellow-300">"Aadil Hussain"</span>,</div>
            <div className="pl-6"><span className="text-gray-400">"role":</span> <span className="text-yellow-300">"Software Engineering Student"</span>,</div>
            <div className="pl-6"><span className="text-gray-400">"university":</span> <span className="text-yellow-300">"Sukkur IBA University"</span>,</div>
            <div className="pl-6"><span className="text-gray-400">"location":</span> <span className="text-yellow-300">"Dadu, Sindh, Pakistan"</span>,</div>
            <div className="pl-6"><span className="text-gray-400">"github":</span> <span className="text-yellow-300">"github.com/aadilhussain7405"</span>,</div>
            <div className="pl-6"><span className="text-gray-400">"coreFoundations":</span> <span className="text-cyber-cyan">&#91;</span></div>
            <div className="pl-12"><span className="text-yellow-300">"Python"</span>,</div>
            <div className="pl-12"><span className="text-yellow-300">"Java"</span>,</div>
            <div className="pl-12"><span className="text-yellow-300">"OOP"</span>,</div>
            <div className="pl-12"><span className="text-yellow-300">"Data Structures & Algorithms"</span></div>
            <div className="pl-6"><span className="text-cyber-cyan">&#93;</span></div>
            <div>&#125;;</div>
          </>
        );
      case 'education.json':
        return (
          <>
            <div><span className="text-pink-500">const</span> <span className="text-blue-400">education</span> = &#123;</div>
            <div className="pl-6 mt-1"><span className="text-gray-400">"degree":</span> <span className="text-yellow-300">"BS Software Engineering"</span>,</div>
            <div className="pl-6"><span className="text-gray-400">"timeline":</span> <span className="text-yellow-300">"Aug 2024 - Aug 2028 (Expected)"</span>,</div>
            <div className="pl-6"><span className="text-gray-400">"campus":</span> <span className="text-yellow-300">"BBSIMS Campus, Dadu"</span>,</div>
            <div className="pl-6"><span className="text-gray-400">"currentStatus":</span> <span className="text-yellow-300">"Completing 5th Semester"</span>,</div>
            <div className="pl-6"><span className="text-gray-400">"cgpa":</span> <span className="text-orange-400">3.14</span>,</div>
            <div className="pl-6"><span className="text-gray-400">"keyCoursework":</span> <span className="text-cyber-cyan">&#91;</span></div>
            <div className="pl-12"><span className="text-yellow-300">"Data Structures & Algorithms"</span>,</div>
            <div className="pl-12"><span className="text-yellow-300">"Object-Oriented Programming"</span>,</div>
            <div className="pl-12"><span className="text-yellow-300">"Database Systems"</span>,</div>
            <div className="pl-12"><span className="text-yellow-300">"Software Engineering"</span></div>
            <div className="pl-6"><span className="text-cyber-cyan">&#93;</span></div>
            <div>&#125;;</div>
          </>
        );
      case 'about_me.txt':
        return (
          <div className="text-gray-300 leading-relaxed font-sans text-xs whitespace-pre-wrap">
{`I am a dedicated Software Engineering student at Sukkur IBA University with strong core computer science fundamentals.

I have completed two independent projects:
- Heart Rate Detection System (Python/PPG Signal Processing)
- Smart Expense Tracker (Java/OOP/Data Structures)

I focus on scoping, architecture, and delivering functional, well-documented applications. Currently studying frontend frameworks like React to progress into full-stack development, and looking for paid internship opportunities.`}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#090d16] border-t border-b border-white/5">
      {/* Background glowing aurora */}
      <div className="absolute right-0 top-1/2 w-80 h-80 rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple shadow-neon-purple animate-ping" />
            <span className="font-mono text-xs text-cyber-purple-light uppercase tracking-widest">// 01. Profile</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white uppercase tracking-tight">
            About Aadil
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-cyber-purple to-transparent mt-3" />
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Tabbed Mock IDE */}
          <div className="lg:col-span-6 flex justify-center w-full">
            <div 
              ref={terminalRef}
              className="w-full max-w-lg glass-card rounded-md shadow-neon-purple overflow-hidden border border-cyber-purple/20 select-none bg-black/30"
            >
              {/* IDE Tabs Header Bar */}
              <div className="bg-[#111827] flex items-center border-b border-white/5 font-mono text-xs text-gray-500">
                
                {/* Visual Window Dot Controls */}
                <div className="flex items-center gap-1.5 px-4">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/40 border border-red-500/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40 border border-yellow-500/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/40 border border-green-500/20" />
                </div>
                
                {/* File Tabs */}
                <div className="flex flex-grow border-l border-white/5">
                  {['bio.json', 'education.json', 'about_me.txt'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-3 border-r border-white/5 transition-all text-[10px] uppercase tracking-wider font-bold cursor-pointer ${
                        activeTab === tab
                          ? 'bg-[#090d16] text-cyber-cyan border-t-2 border-t-cyber-cyan font-extrabold'
                          : 'text-gray-500 hover:text-gray-300 bg-black/10'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* IDE Workspace Content */}
              <div 
                ref={codeContentRef}
                className="p-6 font-mono text-[11px] md:text-xs leading-relaxed text-gray-300 min-h-[300px] overflow-x-auto no-scrollbar bg-black/45 flex flex-col justify-between"
              >
                <div>
                  {renderTabContent()}
                </div>

                {/* Cyber Command Prompt */}
                <div className="mt-6 border-t border-white/5 pt-4 text-cyan-400/50 flex items-center gap-2">
                  <span>$</span>
                  <span className="text-white select-all">node acadil --run-profile</span>
                  <span className="w-1.5 h-3.5 bg-cyber-cyan animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Biography & Stats Cards */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            <h3 className="font-heading font-bold text-2xl text-white mb-6">
              Engineering functional solutions with a focus on clean logic, OOP fundamentals, and data structures.
            </h3>
            
            <p className="text-gray-400 leading-relaxed text-sm md:text-base mb-6 font-sans">
              I'm <span className="text-white font-semibold">Aadil Hussain</span>, currently studying Software Engineering at Sukkur University. My focus is on writing structured, reliable, and performant code. I enjoy building backend architectures, solving complex problems, and maintaining neat public repositories.
            </p>

            <p className="text-gray-400 leading-relaxed text-sm md:text-base mb-8 font-sans">
              I am expanding my skill set to frontend frameworks like React to build interactive user interfaces. I practice competitive programming on platforms like LeetCode and HackerRank to continuously sharpen my problem-solving skills.
            </p>

            {/* Glowing Count-Up Metrics Cards */}
            <div className="grid grid-cols-3 gap-4 w-full">
              
              {/* Metric 1 */}
              <div className="glass-card p-4 rounded border-white/5 hover:border-cyber-purple/30 shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1">
                <div className="text-3xl font-heading font-extrabold text-cyber-purple flex items-center">
                  <span ref={gpaRef}>0</span>
                </div>
                <div className="text-[9px] font-mono text-gray-500 uppercase tracking-wider mt-2">
                  Academic CGPA
                </div>
              </div>

              {/* Metric 2 */}
              <div className="glass-card p-4 rounded border-white/5 hover:border-cyber-cyan/30 shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1">
                <div className="text-3xl font-heading font-extrabold text-cyber-cyan flex items-center">
                  <span ref={projectsRef}>0</span>
                </div>
                <div className="text-[9px] font-mono text-gray-500 uppercase tracking-wider mt-2">
                  Key Projects
                </div>
              </div>

              {/* Metric 3 */}
              <div className="glass-card p-4 rounded border-white/5 hover:border-cyber-purple/30 shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1">
                <div className="text-3xl font-heading font-extrabold text-cyber-purple flex items-center">
                  <span ref={semesterRef}>0</span>
                </div>
                <div className="text-[9px] font-mono text-gray-500 uppercase tracking-wider mt-2">
                  Completed Semesters
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
