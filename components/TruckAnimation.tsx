import React from 'react';
import { motion } from 'framer-motion';

interface TruckAnimationProps {
  trigger: boolean;
  onComplete: () => void;
}

export const TruckAnimation: React.FC<TruckAnimationProps> = ({ trigger, onComplete }) => {
  if (!trigger) return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      
      {/* The Wipe Background (Green Energetic Field) */}
      <motion.div
        className="absolute inset-0 bg-schneider-500 z-10"
        initial={{ x: '-100%' }}
        animate={{ x: ['-100%', '0%', '100%'] }}
        transition={{ duration: 1.5, times: [0, 0.4, 1], ease: "easeInOut" }}
        onAnimationComplete={onComplete}
      >
         {/* Speed Lines on the wipe */}
         <div className="absolute inset-0 opacity-30 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
         <div className="absolute top-1/2 left-4 md:left-10 text-5xl md:text-9xl font-black text-schneider-900/20 whitespace-nowrap transform -translate-y-1/2 tracking-tighter">
             LOGISTICS IN MOTION // SUPPLY CHAIN OPTIMIZED
         </div>
      </motion.div>

      {/* The Futuristic Truck */}
      <motion.div
        className="absolute top-1/2 transform -translate-y-1/2 z-20"
        initial={{ left: '-100%' }}
        animate={{ left: '150%' }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        {/* Responsive Scale Wrapper: Scales down on mobile, full size on desktop */}
        <div className="relative w-[600px] h-[200px] filter drop-shadow-[0_0_30px_rgba(61,205,88,0.8)] scale-[0.45] md:scale-100 origin-center">
          
          {/* Exhaust Fumes - Particles trailing */}
           <div className="absolute top-[-10px] left-[220px] z-0">
             {[...Array(6)].map((_, i) => (
               <motion.div
                 key={i}
                 className="absolute bg-slate-400/40 rounded-full blur-md"
                 initial={{ x: 0, y: 0, opacity: 0.8, scale: 0.5 }}
                 animate={{ x: -200 - (Math.random() * 100), y: -20 - (Math.random() * 30), opacity: 0, scale: 3 }}
                 transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1, ease: "easeOut" }}
                 style={{ width: 24, height: 24 }}
               />
             ))}
           </div>

          {/* Truck Cabin */}
          <div className="absolute right-0 bottom-0 w-64 h-48 bg-slate-900 border border-slate-600 transform skew-x-[-12deg] rounded-sm overflow-hidden z-10">
             {/* Windshield */}
             <div className="absolute top-4 right-[-10px] w-40 h-24 bg-gradient-to-br from-cyan-900 to-slate-900 border-l-4 border-slate-700 opacity-90 skew-x-[10deg]"></div>
             {/* Grille */}
             <div className="absolute bottom-4 right-2 w-12 h-24 flex flex-col gap-2">
                {[1,2,3,4].map(i => <div key={i} className="w-full h-2 bg-slate-700 shadow-[0_0_5px_#3dcd58]"></div>)}
             </div>
             {/* Headlight - High Beam */}
             <div className="absolute bottom-8 right-0 w-8 h-4 bg-white box-shadow-[0_0_30px_rgba(255,255,255,1)]"></div>
             <div className="absolute bottom-6 right-[-150px] w-[300px] h-32 bg-gradient-to-r from-white/30 to-transparent transform rotate-12 blur-xl pointer-events-none"></div>

             {/* Exhaust Stack */}
             <div className="absolute top-0 left-4 w-6 h-full bg-slate-700 border-r border-slate-500 transform -skew-x-[5deg]"></div>
          </div>

          {/* Trailer (Container) */}
          <div className="absolute right-56 bottom-2 w-[400px] h-52 bg-slate-800 border-2 border-schneider-500/50 flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-10">
              <div className="border-4 border-dashed border-schneider-500/30 w-[90%] h-[80%] flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-sm relative overflow-hidden">
                 
                 {/* Laser Scan Effect inside container */}
                 <motion.div 
                    className="absolute top-0 left-0 w-full h-1 bg-schneider-500 shadow-[0_0_15px_#3dcd58]"
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                 />

                 <motion.h1 
                   className="text-4xl font-black text-white tracking-widest italic relative z-10"
                   animate={{ 
                     textShadow: ["0 0 5px #fff", "0 0 25px #3dcd58", "0 0 5px #fff"],
                     scale: [1, 1.05, 1]
                   }}
                   transition={{ duration: 0.5, repeat: Infinity }}
                 >
                   SCHNEIDER
                 </motion.h1>
                 <motion.h2 
                   className="text-xl font-bold text-schneider-500 tracking-[0.5em] relative z-10"
                   animate={{ opacity: [0.5, 1, 0.5] }}
                   transition={{ duration: 0.2, repeat: Infinity }}
                 >
                   ELECTRIC
                 </motion.h2>
              </div>
              
              {/* Rear Brake Lights - Strong Pulse */}
              <div className="absolute left-[-6px] bottom-4 w-3 h-12 bg-red-600 shadow-[0_0_30px_red] animate-pulse rounded-l-md"></div>
              <div className="absolute left-[-6px] top-4 w-3 h-3 bg-red-500 shadow-[0_0_15px_red] rounded-full"></div>
          </div>

          {/* Connector */}
          <div className="absolute right-52 bottom-10 w-10 h-4 bg-slate-600 z-0"></div>

          {/* Underglow */}
          <div className="absolute bottom-[-30px] left-[15%] w-[70%] h-8 bg-schneider-500/40 blur-xl rounded-full"></div>

          {/* Wheels Container */}
          <div className="absolute bottom-[-25px] right-0 w-full h-24 pointer-events-none z-20">
             
             {/* Trailer Wheel 1 */}
             <div className="absolute right-[380px]">
                <div className="w-24 h-24 bg-black rounded-full border-4 border-slate-700 animate-spin flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.8)]">
                  <div className="w-16 h-16 border-2 border-dashed border-slate-500 rounded-full relative flex items-center justify-center">
                      <div className="w-10 h-10 bg-slate-800 rounded-full border border-slate-600"></div>
                      <div className="absolute inset-0 border-2 border-schneider-500/50 rounded-full animate-pulse"></div>
                  </div>
                </div>
             </div>

             {/* Trailer Wheel 2 */}
             <div className="absolute right-[280px]">
                <div className="w-24 h-24 bg-black rounded-full border-4 border-slate-700 animate-spin flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.8)]">
                  <div className="w-16 h-16 border-2 border-dashed border-slate-500 rounded-full relative flex items-center justify-center">
                      <div className="w-10 h-10 bg-slate-800 rounded-full border border-slate-600"></div>
                      <div className="absolute inset-0 border-2 border-schneider-500/50 rounded-full animate-pulse"></div>
                  </div>
                </div>
             </div>

             {/* Cabin Wheel - Tech Glow */}
             <div className="absolute right-[60px]">
                <div className="w-24 h-24 bg-black rounded-full border-4 border-slate-700 animate-spin flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.8)]">
                  <div className="w-16 h-16 border-2 border-dashed border-slate-500 rounded-full relative flex items-center justify-center">
                      <div className="w-10 h-10 bg-slate-800 rounded-full border border-slate-600"></div>
                      {/* Glowing Cyan Rim */}
                      <div className="absolute inset-0 border-[3px] border-cyan-400 rounded-full shadow-[0_0_20px_cyan]"></div>
                  </div>
                </div>
             </div>

          </div>

          {/* Motion Blur Lines */}
          <div className="absolute top-10 right-[-100px] w-64 h-2 bg-white/20 rounded-full"></div>
          <div className="absolute bottom-20 right-[-150px] w-80 h-4 bg-schneider-500/40 rounded-full blur-sm"></div>
        </div>
      </motion.div>
    </div>
  );
};