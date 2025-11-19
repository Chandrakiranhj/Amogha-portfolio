import React, { useState, useEffect, useRef } from 'react';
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
  ArrowRight,
  Server,
  Database,
  FileText,
  CheckCircle2,
  Terminal as TerminalIcon,
  ScanLine
} from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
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
    // Adjusted height and bottom position for mobile to avoid overlap with mobile nav (16px)
    <div className="absolute bottom-0 left-0 w-full h-48 md:h-32 overflow-hidden pointer-events-none z-10 border-t border-slate-800 bg-[#020617]">
      {/* Distance Fog / Horizon */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-20"></div>
      
      {/* Road Grid Floor for depth */}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(30,41,59,0.2)_25%,rgba(30,41,59,0.2)_26%,transparent_27%,transparent_74%,rgba(30,41,59,0.2)_75%,rgba(30,41,59,0.2)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(30,41,59,0.2)_25%,rgba(30,41,59,0.2)_26%,transparent_27%,transparent_74%,rgba(30,41,59,0.2)_75%,rgba(30,41,59,0.2)_76%,transparent_77%,transparent)] bg-[length:60px_60px] perspective-[500px] opacity-30 transform rotate-x-12 origin-bottom"></div>

      {/* Lane 1: Passing Lane (Fast, Far) - Lifted for Mobile */}
      <div className="absolute bottom-28 md:bottom-16 w-full h-16 opacity-60 blur-[1px]">
         <motion.div 
            className="absolute"
            initial={{ x: '-30vw' }}
            animate={{ x: '120vw' }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear", delay: 3 }}
         >
            <MiniTruck direction="right" scale={0.7} />
         </motion.div>
      </div>

      {/* Road Markings - Lifted for Mobile */}
      <div className="absolute bottom-24 md:bottom-12 left-0 right-0 h-0 border-t-2 border-dashed border-slate-700/50 w-[200%] animate-road-scroll"></div>

      {/* Lane 2: Main Lane (Closer, Right to Left) - Lifted to be visible above nav */}
      <div className="absolute bottom-20 md:bottom-5 w-full h-20">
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
      <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-[#020617] to-transparent z-40"></div>
    </div>
  );
};

// --- VISUALIZATION COMPONENTS ---

const SupplyChainFlow = () => (
  <div className="w-full h-24 bg-slate-900/50 rounded border border-slate-800 relative overflow-hidden flex items-center justify-around px-4">
     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
     
     {[
       { icon: Globe, label: "Source" },
       { icon: Box, label: "Warehouse" },
       { icon: Truck, label: "Transit" },
       { icon: PackageCheck, label: "Delivery" }
     ].map((step, idx) => (
       <div key={idx} className="relative z-10 flex flex-col items-center gap-2">
         <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${idx === 2 ? 'border-schneider-500 bg-schneider-500/10 shadow-[0_0_15px_#3dcd58]' : 'border-slate-600 bg-slate-800'}`}>
           <step.icon size={18} className={idx === 2 ? 'text-schneider-500' : 'text-slate-400'} />
         </div>
         <span className="text-[10px] font-mono uppercase text-slate-500">{step.label}</span>
       </div>
     ))}

     {/* Connecting Line */}
     <div className="absolute top-1/2 left-10 right-10 h-[2px] bg-slate-700 -translate-y-4 z-0">
       <motion.div 
         className="w-full h-full bg-gradient-to-r from-transparent via-schneider-500 to-transparent"
         animate={{ x: ['-100%', '100%'] }}
         transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
       />
     </div>
  </div>
);

const TerminalLog = () => {
  const [lines, setLines] = useState<string[]>([]);
  const logs = [
    "INITIALIZING SUPPLY CHAIN PROTOCOLS...",
    "CONNECTING TO GLOBAL TRADE NETWORK...",
    "OPTIMIZING LOGISTICS ROUTING...",
    "DATA STREAM: ESTABLISHED",
    "USER: AMOGHAVARSHA DETECTED",
    "ACCESS LEVEL: ADMINISTRATOR"
  ];

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < logs.length) {
        setLines(prev => [...prev, logs[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-mono text-xs text-schneider-500/80 space-y-1 p-4 bg-black/40 rounded border border-slate-800 h-32 overflow-hidden">
      {lines.map((line, i) => (
        <div key={i} className="flex gap-2">
          <span className="opacity-50">{`>0${i+1}`}</span>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{line}</motion.span>
        </div>
      ))}
      <motion.div 
        animate={{ opacity: [0, 1, 0] }} 
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="w-2 h-4 bg-schneider-500 inline-block"
      />
    </div>
  );
}

// --- SECTIONS ---

const DashboardSection = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  return (
    <div className="space-y-8 w-full flex flex-col md:min-h-full md:justify-center pt-4 pb-10 md:py-0">
      {/* Hero ID Card - 3D Tilt Effect */}
      <motion.div 
        style={{ rotateX, rotateY, perspective: 1000 }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          x.set(e.clientX - rect.left - rect.width / 2);
          y.set(e.clientY - rect.top - rect.height / 2);
        }}
        onMouseLeave={() => { x.set(0); y.set(0); }}
        className="glass-panel rounded-2xl p-6 md:p-8 relative overflow-hidden group transform-style-preserve-3d transition-transform ease-out duration-200"
      >
        {/* Holographic Scan Overlay */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl z-20 opacity-30">
           <motion.div className="w-full h-2 bg-schneider-500 shadow-[0_0_20px_#3dcd58]" animate={{ top: ['-10%', '110%'] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} style={{ position: 'absolute' }} />
        </div>
        
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-schneider-500 to-transparent opacity-50"></div>
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <div className="w-2 h-2 bg-schneider-500 rounded-full animate-pulse"></div>
          <span className="font-mono text-xs text-schneider-500">LIVE TRACKING</span>
        </div>
  
        <div className="flex flex-col items-center md:items-center md:flex-row gap-6 md:gap-8 z-10 relative">
          {/* Holographic Profile Container */}
          <div className="w-32 h-32 md:w-40 md:h-40 relative shrink-0 group-hover:scale-105 transition-transform">
               {/* Rotating Ring */}
               <div className="absolute inset-0 border-2 border-dashed border-schneider-500/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
               <div className="absolute inset-2 border border-schneider-500/50 rounded-full"></div>
               
               <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-slate-800 shadow-[0_0_30px_rgba(61,205,88,0.3)] bg-slate-900">
                 <img 
                   src="https://ui-avatars.com/api/?name=Amoghavarsha+N&background=0f172a&color=3dcd58&size=256" 
                   alt="Profile" 
                   className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                 />
                 {/* Scanline overlay on image */}
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none"></div>
               </div>
               
               <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-black/80 border border-schneider-500/50 text-schneider-500 text-[10px] px-2 py-0.5 rounded font-mono">
                 IMG_8842.RAW
               </div>
          </div>
  
          <div className="flex-1 text-center md:text-left">
             <h1 className="text-4xl md:text-6xl font-black font-sans text-white tracking-tighter mb-2 drop-shadow-lg">
               {PROFILE_DATA.name.split(' ')[0]}
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-schneider-400 to-schneider-600 block md:inline md:ml-2">{PROFILE_DATA.name.split(' ')[1]}</span>
             </h1>
             <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-6">
               <span className="px-3 py-1 bg-schneider-500/10 border border-schneider-500/30 rounded text-schneider-500 font-mono text-xs md:text-sm flex items-center gap-2">
                 <Cpu size={12} /> {PROFILE_DATA.headline.split('|')[0]}
               </span>
               <span className="px-3 py-1 bg-slate-800/50 border border-slate-700 rounded text-slate-400 font-mono text-xs md:text-sm">
                 Supply Chain Engineer
               </span>
             </div>
             
             <div className="flex justify-center md:justify-start gap-4">
                <button className="bg-schneider-600 hover:bg-schneider-500 text-white px-8 py-3 rounded-sm font-bold skew-x-[-10deg] transition-all hover:shadow-[0_0_20px_rgba(61,205,88,0.6)] flex items-center gap-2 text-sm md:text-base group">
                  <span className="skew-x-[10deg] flex items-center gap-2">
                    <Linkedin size={18} className="group-hover:animate-bounce" /> 
                    INITIATE LINK
                  </span>
                </button>
                <button className="bg-transparent border border-slate-500 hover:border-schneider-500 text-slate-300 hover:text-white px-8 py-3 rounded-sm skew-x-[-10deg] transition-all flex items-center gap-2 text-sm md:text-base group">
                   <span className="skew-x-[10deg] flex items-center gap-2">
                     <Mail size={18} className="group-hover:rotate-12 transition-transform" /> 
                     TRANSMIT MSG
                   </span>
                </button>
             </div>
          </div>
        </div>
  
        {/* Background Deco */}
        <div className="absolute -bottom-10 -right-10 text-9xl font-black text-slate-800/30 font-barcode pointer-events-none select-none opacity-20">
          SCHNEIDER
        </div>
      </motion.div>
  
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
         {/* KPI Widget - Gauge Style */}
         <motion.div 
           initial={{ y: 20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.2 }}
           className="glass-panel p-6 rounded-xl border-t-4 border-schneider-500 relative overflow-hidden"
         >
            <div className="absolute top-2 right-2 text-schneider-500 opacity-20"><Activity size={40} /></div>
            <h3 className="font-mono text-slate-400 text-xs mb-2">TOTAL EXPERIENCE</h3>
            <div className="flex items-end gap-2">
              <span className="text-5xl font-black text-white">3</span>
              <span className="text-xl font-mono text-schneider-500 mb-2">YRS</span>
            </div>
            <div className="mt-4 flex gap-1">
              {[1,2,3].map(i => <div key={i} className="h-2 flex-1 bg-schneider-500 rounded-sm shadow-[0_0_5px_#3dcd58]"></div>)}
              {[1,2,3,4,5,6,7].map(i => <div key={i} className="h-2 flex-1 bg-slate-800 rounded-sm"></div>)}
            </div>
         </motion.div>
  
         {/* KPI Widget - Projects */}
         <motion.div 
           initial={{ y: 20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.3 }}
           className="glass-panel p-6 rounded-xl border-t-4 border-blue-500 relative overflow-hidden"
         >
            <div className="absolute top-2 right-2 text-blue-500 opacity-20"><Box size={40} /></div>
            <h3 className="font-mono text-slate-400 text-xs mb-2">PROJECTS DEPLOYED</h3>
            <div className="flex items-end gap-2">
              <span className="text-5xl font-black text-white">12</span>
              <span className="text-xl font-mono text-blue-500 mb-2">+</span>
            </div>
            <div className="mt-4 text-xs font-mono text-slate-400 flex items-center gap-2">
               <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> SYSTEM OPTIMAL
            </div>
         </motion.div>
  
         {/* About Terminal */}
         <motion.div 
           initial={{ y: 20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.4 }}
           className="col-span-1 md:col-span-3 glass-panel p-6 rounded-xl flex flex-col md:flex-row gap-6"
         >
           <div className="flex-1">
              <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
                 <TerminalIcon size={16} className="text-schneider-500" />
                 <h3 className="font-mono text-sm text-white font-bold">MISSION CONTROL LOG</h3>
              </div>
              <TerminalLog />
           </div>
           <div className="flex-1 flex flex-col justify-center gap-4">
              <div className="text-xs font-mono text-slate-500 mb-1">SUPPLY CHAIN VISUALIZATION</div>
              <SupplyChainFlow />
           </div>
         </motion.div>
      </div>
    </div>
  );
};

const ExperienceSection = () => (
  <div className="relative pl-2 md:pl-0">
    {/* Conveyor Belt Timeline */}
    <div className="absolute left-2 md:left-8 top-0 bottom-0 w-16 overflow-hidden pointer-events-none">
        {/* Moving Belt Pattern */}
        <div className="absolute left-[22px] top-0 w-2 h-[200%] bg-[repeating-linear-gradient(0deg,transparent,transparent_10px,#334155_10px,#334155_20px)] animate-conveyor opacity-50"></div>
        <div className="absolute left-[26px] top-0 bottom-0 w-[2px] bg-schneider-500/30"></div>
    </div>

    <div className="space-y-12 py-4">
      {PROFILE_DATA.experiences.map((exp, index) => (
        <motion.div 
          key={exp.id}
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: index * 0.15 }}
          className="relative pl-12 md:pl-24 group"
        >
          {/* Timeline Node - Status Indicator */}
          <div className="absolute left-[16px] md:left-[21px] top-8 w-8 h-8 bg-slate-950 border border-slate-700 rounded-sm z-10 flex items-center justify-center shadow-lg group-hover:border-schneider-500 transition-colors">
             {index === 0 ? (
                <div className="w-4 h-4 bg-schneider-500 animate-pulse shadow-[0_0_10px_#3dcd58]"></div>
             ) : (
                <div className="w-4 h-4 bg-slate-700 rounded-full"></div>
             )}
          </div>
          
          {/* Connecting Arm */}
          <div className="absolute left-[40px] md:left-[45px] top-12 w-6 md:w-16 h-[2px] bg-slate-700 group-hover:bg-schneider-500 transition-colors"></div>

          {/* Manifest Card */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 p-0 rounded-sm relative overflow-hidden group-hover:border-schneider-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(61,205,88,0.1)]">
            {/* Perforated Edge Effect */}
            <div className="absolute left-0 top-0 bottom-0 w-4 border-r-2 border-dashed border-slate-800 bg-slate-950/50"></div>
            
            {/* Card Content */}
            <div className="pl-8 p-6 relative">
                {/* Top Metadata Bar */}
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4 border-b border-slate-800 pb-4">
                   <div>
                      <h3 className="text-2xl font-bold text-white font-sans tracking-tight">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-schneider-400 font-mono text-sm mt-1">
                        <Anchor size={14} /> {exp.company.toUpperCase()}
                      </div>
                   </div>
                   <div className="text-right">
                      <div className="font-barcode text-4xl text-slate-600 opacity-50 leading-none">
                        {exp.id}
                      </div>
                      <div className={`text-[10px] font-mono uppercase px-2 py-1 rounded mt-1 inline-block ${index === 0 ? 'bg-schneider-500 text-slate-900 font-bold animate-pulse' : 'bg-slate-800 text-slate-400'}`}>
                        {index === 0 ? 'STATUS: IN TRANSIT' : 'STATUS: DELIVERED'}
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div className="md:col-span-2">
                      <h4 className="text-xs font-mono text-slate-500 mb-2 uppercase">Manifest Description</h4>
                      <p className="text-slate-300 text-sm leading-relaxed border-l-2 border-slate-700 pl-4">
                        {exp.description}
                      </p>
                   </div>
                   <div className="bg-slate-950/50 p-4 rounded border border-slate-800">
                      <h4 className="text-xs font-mono text-slate-500 mb-2 uppercase">Cargo / Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map(skill => (
                          <span key={skill} className="text-[10px] px-2 py-1 bg-slate-800 text-slate-300 font-mono border border-slate-700">
                            {skill}
                          </span>
                        ))}
                      </div>
                   </div>
                </div>
                
                {/* Footer Data */}
                <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center text-xs font-mono text-slate-500">
                   <div className="flex items-center gap-2"><MapPin size={12} /> {exp.location}</div>
                   <div>DURATION: {exp.duration}</div>
                </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const EducationSection = () => (
  <div className="grid grid-cols-1 gap-8">
     <div className="flex items-center gap-4 mb-4">
        <div className="h-[1px] bg-slate-700 flex-1"></div>
        <h2 className="text-slate-500 font-mono text-xs md:text-sm tracking-[0.3em]">ENGINEERING BLUEPRINTS & CERTIFICATIONS</h2>
        <div className="h-[1px] bg-slate-700 flex-1"></div>
     </div>

     {PROFILE_DATA.education.map((edu, index) => (
       <motion.div
         key={edu.id}
         initial={{ scale: 0.95, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         transition={{ delay: index * 0.2 }}
         className="bg-[#0f172a] border border-slate-600 p-1 relative overflow-hidden group"
       >
          {/* Blueprint Grid Background */}
          <div className="absolute inset-0 bg-blueprint opacity-20 pointer-events-none"></div>
          
          <div className="border border-dashed border-slate-500 p-6 relative z-10 flex flex-col md:flex-row gap-6 items-center">
             {/* Technical Drawing of Cap */}
             <div className="w-24 h-24 border border-slate-500 flex items-center justify-center bg-slate-900/50 relative shrink-0">
                <GraduationCap size={40} className="text-slate-400 stroke-[1]" />
                <div className="absolute top-0 left-0 text-[8px] font-mono text-slate-500 p-1">FIG. 1A</div>
                
                {/* Measurement Lines */}
                <div className="absolute -right-2 top-0 bottom-0 w-[1px] bg-slate-600 flex flex-col justify-between items-center">
                   <div className="w-2 h-[1px] bg-slate-600"></div>
                   <div className="w-2 h-[1px] bg-slate-600"></div>
                </div>
             </div>

             <div className="flex-1 text-center md:text-left">
                 <div className="text-xs font-mono text-schneider-500 mb-1">CERTIFICATE OF ORIGIN // {edu.id}</div>
                 <h3 className="text-xl md:text-2xl font-bold text-white font-sans uppercase tracking-wider">{edu.institution}</h3>
                 <div className="text-slate-400 font-mono text-sm mt-2 border-t border-slate-700 pt-2 inline-block">
                    {edu.degree}
                 </div>
             </div>

             <div className="text-right hidden md:block">
                <div className="w-24 h-24 border-2 border-schneider-500 rounded-full flex items-center justify-center opacity-50 rotate-[-15deg] group-hover:opacity-100 group-hover:rotate-0 transition-all duration-500">
                    <div className="text-center">
                       <div className="text-[10px] text-schneider-500 font-bold">VERIFIED</div>
                       <div className="text-xl font-black text-schneider-500">{edu.year.split(' - ')[1]}</div>
                    </div>
                </div>
             </div>
          </div>

          {/* Corner Markers */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white"></div>
       </motion.div>
     ))}
  </div>
);

// 3D Isometric Skill Cube
const IsometricContainer: React.FC<{ name: string, level: number, index: number }> = ({ name, level, index }) => {
  return (
    <div className="relative w-32 h-32 md:w-40 md:h-40 perspective-1000 group mx-auto" style={{ perspective: '1000px' }}>
       <div className="w-full h-full relative preserve-3d transition-transform duration-500 ease-out group-hover:scale-110" 
            style={{ transformStyle: 'preserve-3d', transform: 'rotateX(60deg) rotateY(0deg) rotateZ(-45deg)' }}>
          
          {/* Shadow */}
          <div className="absolute inset-0 bg-black/50 blur-md transform translate-z-[-20px] scale-90"></div>

          {/* Base */}
          <div className="absolute inset-0 bg-slate-800 border border-slate-600"></div>

          {/* The Skill Bar (3D Extrusion) - Height depends on level */}
          <motion.div 
            initial={{ translateZ: 0 }}
            animate={{ translateZ: level }} // Scale z-height based on level
            transition={{ duration: 1, delay: index * 0.1, type: "spring" }}
            className="absolute inset-2 preserve-3d"
            style={{ transformStyle: 'preserve-3d' }}
          >
              {/* Top Face */}
              <div className="absolute inset-0 bg-schneider-500/20 border border-schneider-500 flex items-center justify-center" 
                   style={{ transform: `translateZ(${level}px)` }}>
                  <span className="text-white font-black text-lg transform rotate-45 opacity-0 group-hover:opacity-100 transition-opacity">
                    {level}%
                  </span>
              </div>

              {/* Side Face 1 (Right) */}
              <div className="absolute top-0 right-0 h-full bg-schneider-600/80 origin-right"
                   style={{ width: `${level}px`, transform: 'rotateY(90deg)' }}>
              </div>

              {/* Side Face 2 (Front) */}
              <div className="absolute bottom-0 left-0 w-full bg-schneider-500/80 origin-bottom"
                   style={{ height: `${level}px`, transform: 'rotateX(90deg)' }}>
                  {/* Container Ribs Pattern */}
                  <div className="w-full h-full bg-[repeating-linear-gradient(90deg,transparent,transparent_4px,rgba(0,0,0,0.2)_5px)]"></div>
              </div>
          </motion.div>

          {/* Label floating above */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-center whitespace-nowrap transform rotateX(-60deg) rotateZ(45deg) translateZ(100px)">
             <div className="bg-slate-900/90 text-white text-xs px-2 py-1 border border-slate-700 rounded font-mono">
                {name}
             </div>
          </div>
       </div>
    </div>
  )
}

const SkillsSection = () => {
  const technicalSkills = PROFILE_DATA.skills.filter(s => s.category === 'Technical');
  const domainSkills = PROFILE_DATA.skills.filter(s => s.category === 'Domain');

  return (
    <div className="space-y-12">
      {/* Section 1: Technical Inventory (3D Isometric) */}
      <div>
         <div className="flex items-center gap-3 mb-8 border-b border-slate-700 pb-3">
            <Server className="text-schneider-500" />
            <h3 className="font-sans font-bold text-lg md:text-xl text-white">TECHNICAL INVENTORY BAY</h3>
         </div>
         
         <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-4 py-10 perspective-1000">
            {technicalSkills.map((skill, idx) => (
               <IsometricContainer key={skill.name} name={skill.name} level={skill.level} index={idx} />
            ))}
         </div>
      </div>

      {/* Section 2: Domain Knowledge (Data Cards) */}
      <div>
         <div className="flex items-center gap-3 mb-8 border-b border-slate-700 pb-3">
            <Database className="text-blue-500" />
            <h3 className="font-sans font-bold text-lg md:text-xl text-white">DOMAIN EXPERTISE DATABASE</h3>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {domainSkills.map((skill, idx) => (
              <motion.div 
                key={skill.name}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 + (idx * 0.1) }}
                className="bg-slate-900 border border-slate-800 p-6 rounded relative overflow-hidden group hover:border-blue-500 transition-colors"
              >
                 <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-30 transition-opacity">
                    <FileText size={60} />
                 </div>
                 
                 <h4 className="text-slate-400 font-mono text-xs mb-2">SKILL_ID_{idx + 100}</h4>
                 <div className="text-xl font-bold text-white mb-4">{skill.name}</div>
                 
                 {/* Digital Progress Bar */}
                 <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: `${skill.level}%` }}
                         transition={{ duration: 1, delay: 0.5 }}
                         className="h-full bg-blue-500 relative"
                       >
                          <div className="absolute right-0 top-0 bottom-0 w-1 bg-white animate-pulse"></div>
                       </motion.div>
                    </div>
                    <span className="font-mono text-blue-400">{skill.level}%</span>
                 </div>
                 
                 <div className="mt-4 flex gap-2">
                   <CheckCircle2 size={14} className="text-green-500" />
                   <span className="text-xs text-slate-500">Certified Proficient</span>
                 </div>
              </motion.div>
            ))}
         </div>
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

      {/* Sidebar Navigation (Desktop) */}
      <aside className="hidden md:flex w-24 flex-col items-center py-8 border-r border-slate-800 bg-slate-950/90 z-50 relative">
         <div className="mb-12 w-12 h-12 bg-schneider-500 rounded-lg flex items-center justify-center text-slate-900 font-black text-xl shadow-[0_0_20px_#3dcd58] relative overflow-hidden">
           <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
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
                  <div className="absolute left-16 top-1/2 -translate-y-1/2 bg-slate-800 text-white text-xs font-mono px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-slate-700 z-50 shadow-xl">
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
            <Wifi size={20} className="animate-pulse" />
            <Battery size={20} />
         </div>
      </aside>

      {/* Mobile Navigation Bottom */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-slate-950 border-t border-slate-800 z-50 flex justify-around items-center px-4 backdrop-blur-lg bg-slate-950/90">
        {NAV_ITEMS.map((item) => {
            const Icon = {
              LayoutDashboard, Truck, PackageCheck, GraduationCap
            }[item.icon] as any;
            const isActive = activeSection === item.id;
            return (
              <button key={item.id} onClick={() => handleNavClick(item.id)} className={`flex flex-col items-center gap-1 ${isActive ? 'text-schneider-500' : 'text-slate-500'}`}>
                 <Icon size={20} />
                 <span className="text-[10px] font-mono">{item.label.split(' ')[0]}</span>
              </button>
            )
        })}
      </div>

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col h-full overflow-hidden">
        
        {/* Header */}
        <header className="h-14 md:h-16 border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm flex items-center justify-between px-4 md:px-8 z-40">
           <div className="flex items-center gap-4">
              <div className="hidden md:block text-xs font-mono text-slate-500">
                 SYSTEM: <span className="text-schneider-500">ONLINE</span>
              </div>
              <div className="h-4 w-[1px] bg-slate-800 hidden md:block"></div>
              <div className="text-xs md:text-sm font-mono text-white flex items-center gap-2">
                 <span className="text-schneider-500">///</span> {activeSection}
              </div>
           </div>
           <div className="flex items-center gap-4">
              <div className="text-[10px] md:text-xs font-mono text-slate-500 hidden md:block">
                 LAT: 12.9716° N | LON: 77.5946° E
              </div>
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_red]"></div>
           </div>
        </header>

        {/* Scrollable Content - Added extra bottom padding for mobile to clear trucks + nav */}
        <div className="flex-1 overflow-y-auto custom-scroll p-4 md:p-12 pb-48 md:pb-32 relative z-30">
          <AnimatePresence mode='wait'>
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.3 }}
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