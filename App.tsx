import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Truck, 
  PackageCheck, 
  GraduationCap, 
  MapPin, 
  Globe, 
  Linkedin, 
  Mail,
  Box,
  Activity,
  Anchor,
  Cpu,
  Wifi,
  Battery,
  BarChart3,
  Search,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapBackground } from './components/MapBackground';
import { TruckAnimation } from './components/TruckAnimation';
import { NAV_ITEMS, PROFILE_DATA } from './constants';
import { SectionId } from './types';

// --- ANIMATED COMPONENTS ---

const MiniTruck = ({ direction = 'right', scale = 1 }: { direction: 'left' | 'right', scale?: number }) => {
  const isRight = direction === 'right';
  
  return (
    <div className={`relative group ${isRight ? '' : 'scale-x-[-1]'}`} style={{ transform: `scaleX(${isRight ? 1 : -1}) scale(${scale})` }}>
       {/* Moving Shadow/Glow on Road */}
       <div className="absolute -bottom-1 left-2 right-2 h-3 bg-schneider-500/20 blur-md rounded-full"></div>
       
       <div className="relative flex items-end filter drop-shadow-lg">
          {/* Trailer Section */}
          <div className="w-56 h-20 bg-gradient-to-b from-slate-800 via-slate-800 to-slate-900 border border-slate-700/50 rounded-sm relative overflow-hidden z-10">
              {/* Metallic Texture Overlay */}
              <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,#000_3px,#000_4px)]"></div>
              
              {/* Container Ribs */}
              <div className="absolute inset-0 flex justify-between px-2 opacity-30">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="w-4 h-full bg-gradient-to-r from-black/50 to-transparent border-l border-white/5"></div>
                  ))}
              </div>
              
              {/* Branding - Unflipped via inner scale */}
              <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="bg-slate-900/80 backdrop-blur-sm px-3 py-1 border border-schneider-500/30 rounded flex items-center gap-2" style={{ transform: isRight ? 'none' : 'scaleX(-1)' }}>
                      <div className="h-6 w-6 border border-schneider-500 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(61,205,88,0.4)]">
                          <div className="w-3 h-3 bg-schneider-500 rounded-sm animate-pulse"></div>
                      </div>
                      <div className="flex flex-col">
                          <span className="text-[10px] font-black text-white leading-none tracking-widest">SCHNEIDER</span>
                          <span className="text-[7px] font-bold text-schneider-500 leading-none tracking-[0.3em]">LOGISTICS</span>
                      </div>
                  </div>
              </div>

              {/* Reflective Strips */}
              <div className="absolute bottom-2 left-0 w-full h-[2px] flex justify-between px-1">
                 {[...Array(10)].map((_, i) => <div key={i} className="w-4 h-full bg-white/30 rounded-full"></div>)}
              </div>

              {/* Rear/Front Lights on Trailer */}
              <div className="absolute bottom-1 left-1 w-1 h-1 bg-orange-500 rounded-full shadow-[0_0_8px_orange]"></div>
              <div className="absolute bottom-1 right-1 w-1 h-1 bg-red-600 rounded-full shadow-[0_0_8px_red]"></div>
          </div>

          {/* Connector */}
          <div className="w-3 h-6 bg-slate-800 mb-4 z-0 mx-[-2px] border-t border-slate-600"></div>

          {/* Cabin Section */}
          <div className="w-20 h-16 bg-gradient-to-br from-slate-800 to-slate-950 rounded-tr-2xl rounded-br-lg border-t border-r border-slate-600 relative z-10 shadow-2xl">
              {/* Windshield */}
              <div className="absolute top-1 right-1 w-10 h-8 bg-gradient-to-br from-cyan-900/90 to-black border-l border-t border-cyan-500/30 skew-x-[-15deg] rounded-tr-md backdrop-blur-md">
                  {/* Glare */}
                  <div className="absolute top-0 right-0 w-full h-[1px] bg-white/40"></div>
              </div>
              
              {/* Grill */}
              <div className="absolute bottom-1 right-0 w-2 h-6 flex flex-col gap-[2px] opacity-80">
                 {[1,2,3,4].map(i => <div key={i} className="w-full h-[1px] bg-slate-400"></div>)}
              </div>

              {/* Headlight Unit */}
              <div className="absolute bottom-1 right-[-1px] w-1.5 h-3 bg-slate-300 rounded-r-sm overflow-visible">
                  <div className="absolute inset-0 bg-white shadow-[0_0_10px_white,0_0_20px_cyan]"></div>
              </div>
              
              {/* Headlight Beam (The Cone) */}
              <div className="absolute bottom-[-10px] right-[-80px] w-32 h-16 bg-gradient-to-r from-white/20 via-cyan-500/5 to-transparent transform -rotate-6 blur-lg pointer-events-none rounded-full mix-blend-screen"></div>
          </div>
       </div>

       {/* Wheels */}
       <div className="absolute -bottom-3 left-0 w-full flex justify-between px-3 z-20">
           <div className="flex gap-1 pl-2">
               {/* Trailer Wheels */}
               {[1, 2].map(i => (
                 <div key={i} className="w-7 h-7 bg-slate-950 rounded-full border-2 border-slate-700 flex items-center justify-center animate-[spin_0.5s_linear_infinite] shadow-lg">
                     <div className="w-4 h-4 border border-slate-500 rounded-full border-dashed opacity-50"></div>
                     <div className="absolute w-1 h-1 bg-slate-400 rounded-full"></div>
                 </div>
               ))}
           </div>
           
           {/* Cabin Wheel */}
           <div className="pr-2">
               <div className="w-7 h-7 bg-slate-950 rounded-full border-2 border-slate-600 flex items-center justify-center animate-[spin_0.5s_linear_infinite] shadow-lg">
                   <div className="w-4 h-4 border-2 border-schneider-500/40 rounded-full border-dashed"></div>
                   <div className="absolute w-1.5 h-1.5 bg-schneider-500 rounded-full shadow-[0_0_5px_#3dcd58]"></div>
               </div>
           </div>
       </div>
    </div>
  );
};

// 1. Ambient Highway Trucks (Footer)
const AmbientLogistics = () => {
  return (
    <div className="absolute bottom-0 left-0 w-full h-32 overflow-hidden pointer-events-none z-10 border-t border-slate-800 bg-[#020617]">
      {/* Distance Fog / Horizon */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-20"></div>
      
      {/* Road Grid Floor for depth */}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(30,41,59,0.2)_25%,rgba(30,41,59,0.2)_26%,transparent_27%,transparent_74%,rgba(30,41,59,0.2)_75%,rgba(30,41,59,0.2)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(30,41,59,0.2)_25%,rgba(30,41,59,0.2)_26%,transparent_27%,transparent_74%,rgba(30,41,59,0.2)_75%,rgba(30,41,59,0.2)_76%,transparent_77%,transparent)] bg-[length:60px_60px] perspective-[500px] opacity-30 transform rotate-x-12 origin-bottom"></div>

      {/* Lane 1: Passing Lane (Fast, Far) */}
      <div className="absolute bottom-16 w-full h-16 opacity-60 blur-[1px]">
         <motion.div 
            className="absolute"
            initial={{ x: '-30vw' }}
            animate={{ x: '120vw' }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear", delay: 3 }}
         >
            <MiniTruck direction="right" scale={0.7} />
         </motion.div>
      </div>

      {/* Road Markings */}
      <div className="absolute bottom-12 left-0 right-0 h-0 border-t-2 border-dashed border-slate-700/50 w-[200%] animate-road-scroll"></div>

      {/* Lane 2: Main Lane (Closer, Right to Left) */}
      <div className="absolute bottom-5 w-full h-20">
         <motion.div 
            className="absolute z-30"
            initial={{ x: '120vw' }}
            animate={{ x: '-40vw' }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
         >
            <MiniTruck direction="left" scale={1} />
         </motion.div>
      </div>
      
      {/* Foreground Occlusion/Vignette */}
      <div className="absolute bottom-0 w-full h-8 bg-gradient-to-t from-[#020617] to-transparent z-40"></div>
    </div>
  );
};

// --- SECTIONS ---

const DashboardSection = () => (
  <div className="space-y-8 h-full flex flex-col justify-center">
    {/* Hero ID Card */}
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel rounded-2xl p-8 relative overflow-hidden group"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-schneider-500 to-transparent opacity-50"></div>
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <div className="w-2 h-2 bg-schneider-500 rounded-full animate-pulse"></div>
        <span className="font-mono text-xs text-schneider-500">LIVE TRACKING</span>
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center gap-8 z-10 relative">
        <div className="w-32 h-32 rounded-full border-4 border-slate-800 relative overflow-hidden shadow-[0_0_30px_rgba(61,205,88,0.3)]">
             <img 
               src="https://ui-avatars.com/api/?name=Amoghavarsha+N&background=0f172a&color=3dcd58&size=256" 
               alt="Profile" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-schneider-900/50 to-transparent"></div>
             <div className="absolute bottom-0 w-full h-1 bg-schneider-500 animate-pulse"></div>
        </div>

        <div className="flex-1">
           <h1 className="text-5xl md:text-6xl font-bold font-sans text-white tracking-tight mb-2 drop-shadow-lg">
             {PROFILE_DATA.name.split(' ')[0]}
             <span className="text-schneider-500">{PROFILE_DATA.name.split(' ')[1]}</span>
           </h1>
           <div className="flex flex-wrap items-center gap-3 mb-4">
             <span className="px-3 py-1 bg-schneider-500/10 border border-schneider-500/30 rounded text-schneider-500 font-mono text-sm">
               {PROFILE_DATA.headline.split('|')[0]}
             </span>
             <span className="px-3 py-1 bg-slate-800/50 border border-slate-700 rounded text-slate-400 font-mono text-sm">
               Supply Chain Application Engineer
             </span>
           </div>
           
           <div className="flex gap-4">
              <button className="bg-schneider-600 hover:bg-schneider-500 text-white px-6 py-2 rounded-sm font-bold skew-x-[-10deg] transition-all hover:shadow-[0_0_20px_rgba(61,205,88,0.4)] flex items-center gap-2">
                <span className="skew-x-[10deg] flex items-center gap-2"><Linkedin size={18} /> CONNECT</span>
              </button>
              <button className="bg-transparent border border-slate-500 hover:border-schneider-500 text-slate-300 hover:text-white px-6 py-2 rounded-sm skew-x-[-10deg] transition-all flex items-center gap-2">
                 <span className="skew-x-[10deg] flex items-center gap-2"><Mail size={18} /> MESSAGE</span>
              </button>
           </div>
        </div>
      </div>

      {/* Background Deco */}
      <div className="absolute -bottom-10 -right-10 text-9xl font-black text-slate-800/30 font-sans pointer-events-none select-none">
        SCM
      </div>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       {/* KPI Widget */}
       <motion.div 
         initial={{ y: 20, opacity: 0 }}
         animate={{ y: 0, opacity: 1 }}
         transition={{ delay: 0.2 }}
         className="glass-panel p-6 rounded-xl border-l-4 border-schneider-500"
       >
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-mono text-slate-400 text-xs">TOTAL EXPERIENCE</h3>
            <Activity size={16} className="text-schneider-500" />
          </div>
          <div className="text-4xl font-bold font-sans">3<span className="text-xl text-slate-500">Yrs</span></div>
          <div className="mt-2 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
             <div className="h-full bg-schneider-500 w-[70%]"></div>
          </div>
       </motion.div>

       {/* KPI Widget */}
       <motion.div 
         initial={{ y: 20, opacity: 0 }}
         animate={{ y: 0, opacity: 1 }}
         transition={{ delay: 0.3 }}
         className="glass-panel p-6 rounded-xl border-l-4 border-blue-500"
       >
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-mono text-slate-400 text-xs">PROJECTS DELIVERED</h3>
            <Box size={16} className="text-blue-500" />
          </div>
          <div className="text-4xl font-bold font-sans">12<span className="text-xl text-slate-500">+</span></div>
          <div className="mt-2 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
             <div className="h-full bg-blue-500 w-[85%]"></div>
          </div>
       </motion.div>

       {/* About Widget */}
       <motion.div 
         initial={{ y: 20, opacity: 0 }}
         animate={{ y: 0, opacity: 1 }}
         transition={{ delay: 0.4 }}
         className="col-span-1 md:col-span-3 glass-panel p-6 rounded-xl"
       >
         <div className="flex items-center gap-2 mb-4">
            <Search size={16} className="text-schneider-500" />
            <h3 className="font-mono text-sm text-slate-300 uppercase tracking-wider">Manifest Details</h3>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROFILE_DATA.about.map((item, i) => (
               <div key={i} className="flex items-start gap-3 bg-slate-900/50 p-3 rounded border border-slate-800 hover:border-schneider-500/50 transition-colors">
                  <div className="mt-1 w-1.5 h-1.5 bg-schneider-500 rounded-full shadow-[0_0_5px_#3dcd58]"></div>
                  <p className="text-sm text-slate-300 font-mono leading-relaxed">{item}</p>
               </div>
            ))}
         </div>
       </motion.div>
    </div>
  </div>
);

const ExperienceSection = () => (
  <div className="relative pl-4 md:pl-0">
    {/* Timeline Line */}
    <div className="absolute left-4 md:left-8 top-0 bottom-0 w-1 bg-slate-800"></div>
    <div className="absolute left-4 md:left-8 top-0 bottom-0 w-1 bg-schneider-500/30 blur-[2px]"></div>

    <div className="space-y-12 py-4">
      {PROFILE_DATA.experiences.map((exp, index) => (
        <motion.div 
          key={exp.id}
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: index * 0.15 }}
          className="relative pl-12 md:pl-20 group"
        >
          {/* Timeline Node */}
          <div className="absolute left-[11px] md:left-[27px] top-6 w-6 h-6 bg-slate-950 border-2 border-schneider-500 rounded-full z-10 flex items-center justify-center group-hover:scale-125 transition-transform duration-300 shadow-[0_0_15px_rgba(61,205,88,0.5)]">
             <div className="w-2 h-2 bg-schneider-500 rounded-full animate-pulse"></div>
          </div>
          
          {/* Connection Line Horizontal */}
          <div className="absolute left-[30px] top-9 w-8 md:w-12 h-0.5 bg-schneider-500/50"></div>

          <div className="glass-panel p-6 rounded-lg border-l-4 border-l-transparent hover:border-l-schneider-500 transition-all holo-card relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-5 pointer-events-none"></div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2 relative z-10">
               <div>
                  <h3 className="text-2xl font-bold text-white font-sans">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-schneider-400 font-mono text-sm mt-1">
                    <Anchor size={14} /> {exp.company}
                  </div>
               </div>
               <div className="flex flex-col items-end">
                  <span className="px-3 py-1 bg-schneider-900/50 text-schneider-500 border border-schneider-500/20 rounded font-mono text-xs whitespace-nowrap">
                    {exp.duration}
                  </span>
                  <span className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <MapPin size={10} /> {exp.location}
                  </span>
               </div>
            </div>

            <p className="text-slate-300 text-sm mb-4 font-mono leading-relaxed max-w-3xl">
              {exp.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {exp.skills.map(skill => (
                <span key={skill} className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-xs text-slate-400 font-mono hover:text-white hover:border-schneider-500 transition-colors cursor-default">
                  #{skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const EducationSection = () => (
  <div className="grid grid-cols-1 gap-6">
     <div className="flex items-center gap-4 mb-4">
        <div className="h-[1px] bg-slate-700 flex-1"></div>
        <h2 className="text-slate-500 font-mono text-sm tracking-[0.3em]">ACADEMIC CREDENTIALS</h2>
        <div className="h-[1px] bg-slate-700 flex-1"></div>
     </div>

     {PROFILE_DATA.education.map((edu, index) => (
       <motion.div
         key={edu.id}
         initial={{ y: 20, opacity: 0 }}
         animate={{ y: 0, opacity: 1 }}
         transition={{ delay: index * 0.2 }}
         className="glass-panel p-0 rounded-lg overflow-hidden flex flex-col md:flex-row items-stretch holo-card"
       >
          <div className="w-full md:w-32 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center p-4 border-r border-slate-700 relative">
             {/* Decorative Corner */}
             <div className="absolute top-0 left-0 w-0 h-0 border-t-[30px] border-t-schneider-500 border-r-[30px] border-r-transparent opacity-50"></div>
             <GraduationCap size={40} className="text-slate-500" />
             <div className="absolute bottom-2 text-[10px] font-mono text-slate-600">{edu.year}</div>
          </div>
          
          <div className="p-6 flex-1 flex flex-col justify-center">
             <h3 className="text-xl font-bold text-white mb-1">{edu.institution}</h3>
             <div className="text-schneider-500 font-mono text-sm mb-2 border-b border-slate-800 pb-2 inline-block">
               {edu.degree}
             </div>
             <p className="text-xs text-slate-500 font-mono mt-2">
               STATUS: <span className="text-green-500">VERIFIED</span> // ID: {edu.id}
             </p>
          </div>
       </motion.div>
     ))}
  </div>
);

const SkillsSection = () => {
  const technicalSkills = PROFILE_DATA.skills.filter(s => s.category === 'Technical');
  const domainSkills = PROFILE_DATA.skills.filter(s => s.category === 'Domain');

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Technical Inventory */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="glass-panel p-6 rounded-xl"
        >
          <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-3">
             <Cpu className="text-schneider-500" />
             <h3 className="font-sans font-bold text-xl text-white">TECHNICAL INVENTORY</h3>
          </div>
          <div className="space-y-6">
             {technicalSkills.map((skill, idx) => (
               <div key={skill.name}>
                 <div className="flex justify-between text-sm mb-1">
                   <span className="font-mono text-slate-300">{skill.name}</span>
                   <span className="font-mono text-schneider-500">{skill.level}%</span>
                 </div>
                 {/* Custom Bar */}
                 <div className="h-3 bg-slate-900 rounded-sm border border-slate-700 p-[1px] relative overflow-hidden">
                    {/* Grid background for bar */}
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMzM0MTU1IiBmaWxsLW9wYWNpdHk9IjAuMiIvPgo8L3N2Zz4=')]"></div>
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, delay: 0.2 + (idx * 0.1), ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-schneider-600 to-schneider-400 shadow-[0_0_10px_rgba(61,205,88,0.5)] relative"
                    >
                      <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-white opacity-50"></div>
                    </motion.div>
                 </div>
               </div>
             ))}
          </div>
        </motion.div>

        {/* Domain Knowledge */}
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="glass-panel p-6 rounded-xl"
        >
          <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-3">
             <Globe className="text-blue-500" />
             <h3 className="font-sans font-bold text-xl text-white">DOMAIN EXPERTISE</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
             {domainSkills.map((skill, idx) => (
               <motion.div
                 key={skill.name}
                 initial={{ scale: 0.8, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 transition={{ delay: 0.5 + (idx * 0.1) }}
                 className="bg-slate-900/50 border border-slate-700 p-4 rounded flex flex-col items-center justify-center text-center hover:border-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all group relative overflow-hidden"
               >
                  <div className="absolute inset-0 bg-blue-500/5 transform scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom"></div>
                  
                  {/* Circular Progress - Simplified CSS */}
                  <div className="relative w-16 h-16 mb-2 flex items-center justify-center">
                     <svg className="w-full h-full transform -rotate-90">
                       <circle cx="32" cy="32" r="28" stroke="#1e293b" strokeWidth="4" fill="none" />
                       <motion.circle 
                         cx="32" cy="32" r="28" 
                         stroke="#3b82f6" 
                         strokeWidth="4" 
                         fill="none" 
                         strokeDasharray={175}
                         strokeDashoffset={175}
                         animate={{ strokeDashoffset: 175 - (175 * skill.level / 100) }}
                         transition={{ duration: 1.5, delay: 0.8 }}
                       />
                     </svg>
                     <span className="absolute text-xs font-bold text-blue-400">{skill.level}%</span>
                  </div>
                  <span className="text-sm font-mono text-slate-300 z-10">{skill.name}</span>
               </motion.div>
             ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
};

// --- MAIN LAYOUT ---

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.DASHBOARD);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pendingSection, setPendingSection] = useState<SectionId | null>(null);

  const handleNavClick = (id: SectionId) => {
    if (id === activeSection || isTransitioning) return;
    setPendingSection(id);
    setIsTransitioning(true);
  };

  const onTransitionComplete = () => {
    if (pendingSection) {
      setActiveSection(pendingSection);
      setPendingSection(null);
    }
    setTimeout(() => setIsTransitioning(false), 100);
  };

  const renderContent = () => {
    switch (activeSection) {
      case SectionId.DASHBOARD: return <DashboardSection />;
      case SectionId.EXPERIENCE: return <ExperienceSection />;
      case SectionId.EDUCATION: return <EducationSection />;
      case SectionId.SKILLS: return <SkillsSection />;
      default: return <DashboardSection />;
    }
  };

  return (
    <div className="h-screen w-screen font-sans text-white selection:bg-schneider-500 selection:text-white flex overflow-hidden bg-[#020617]">
      <MapBackground />
      
      <TruckAnimation trigger={isTransitioning} onComplete={onTransitionComplete} />

      {/* Sidebar Navigation */}
      <aside className="hidden md:flex w-24 flex-col items-center py-8 border-r border-slate-800 bg-slate-950/90 z-50 relative">
         <div className="mb-12 w-12 h-12 bg-schneider-500 rounded-lg flex items-center justify-center text-slate-900 font-black text-xl shadow-[0_0_20px_#3dcd58]">
           A
         </div>

         <nav className="flex-1 flex flex-col gap-8">
           {NAV_ITEMS.map((item) => {
              const Icon = {
                LayoutDashboard, Truck, PackageCheck, GraduationCap
              }[item.icon] as any;
              const isActive = activeSection === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="relative group"
                >
                  <div className={`p-3 rounded-xl transition-all duration-300 ${isActive ? 'bg-schneider-500 text-slate-900 shadow-[0_0_15px_#3dcd58]' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
                     <Icon size={24} />
                  </div>
                  
                  {/* Tooltip */}
                  <div className="absolute left-16 top-1/2 -translate-y-1/2 bg-slate-800 text-white text-xs font-mono px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-slate-700">
                    {item.label}
                  </div>

                  {/* Active Indicator Line */}
                  {isActive && (
                    <motion.div layoutId="active-nav" className="absolute -right-[13px] top-1/2 -translate-y-1/2 w-1 h-8 bg-schneider-500 rounded-l-full" />
                  )}
                </button>
              );
           })}
         </nav>

         <div className="flex flex-col gap-4 text-slate-500">
            <Wifi size={20} />
            <Battery size={20} />
         </div>
      </aside>

      {/* Mobile Navigation Bottom */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-slate-950 border-t border-slate-800 z-50 flex justify-around items-center px-4">
        {NAV_ITEMS.map((item) => {
            const Icon = {
              LayoutDashboard, Truck, PackageCheck, GraduationCap
            }[item.icon] as any;
            const isActive = activeSection === item.id;
            return (
              <button key={item.id} onClick={() => handleNavClick(item.id)} className={`${isActive ? 'text-schneider-500' : 'text-slate-500'}`}>
                 <Icon size={24} />
              </button>
            )
        })}
      </div>

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col h-full overflow-hidden">
        
        {/* Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm flex items-center justify-between px-8 z-40">
           <div className="flex items-center gap-4">
              <div className="hidden md:block text-xs font-mono text-slate-500">
                 SYSTEM: <span className="text-schneider-500">ONLINE</span>
              </div>
              <div className="h-4 w-[1px] bg-slate-800 hidden md:block"></div>
              <div className="text-sm font-mono text-white flex items-center gap-2">
                 <span className="text-schneider-500">///</span> {activeSection}
              </div>
           </div>
           <div className="flex items-center gap-4">
              <div className="text-xs font-mono text-slate-500 hidden md:block">
                 LAT: 12.9716° N | LON: 77.5946° E
              </div>
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
           </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scroll p-4 md:p-12 pb-32 relative z-30">
          <AnimatePresence mode='wait'>
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-6xl mx-auto"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Background Animation */}
        <AmbientLogistics />
      </main>
    </div>
  );
};

export default App;