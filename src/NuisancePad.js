import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Ghost, Zap } from 'lucide-react';

const MAPPING = {
  'a': '@', 'e': '3', 'i': '!', 'o': '0', 's': '$', 't': '7', ' ': '_',
  'A': '4', 'E': '€', 'I': '1', 'O': '()', 'S': '5', 'T': '+', 'r': '®',
  'l': '|_', 'm': '^^', 'n': '∩', 'u': '|_|', 'y': '¥', 'p': '|*', 'd': '|)',
  'w': '\\/\\/', 'g': '9', 'h': '#', 'c': '(', 'v': '\\/'
};

const GHOST_MESSAGES = [
  " (I'm watching your fingers...)",
  " (That was a typo, right?)",
  " (BORING!!)",
  " (Why are you still typing?)",
  " (Delete me if you dare)",
  " (LOL)",
  " (???)",
  " (I've seen better writing from a 404 page)",
  " (Have you tried a typewriter? It's slower, just like your brain.)"
];

const NuisancePad = ({ onClose, trashPos }) => {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("idle"); // idle, flyCenter, ripping, crumpling, throwing
  const windowRef = useRef(null);

  const numStrips = 20;
  const stripWidth = 450 / numStrips;

  // Realistic Paper Jagged Edge ClipPath (Top and Bottom)
  const jaggedClipPath = "polygon(0% 5%, 15% 0%, 25% 6%, 40% 1%, 55% 7%, 70% 2%, 85% 8%, 100% 3%, 100% 95%, 85% 100%, 75% 94%, 60% 100%, 45% 93%, 30% 100%, 15% 94%, 0% 100%)";

  const handleKeyDown = (e) => {
    if (phase !== "idle") return;

    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      const mappedChar = MAPPING[e.key] || e.key;
      
      if (Math.random() > 0.99) return;

      setText(prev => prev + mappedChar);

      // Trigger THE STATIONARY RIP (10% chance for testing)
      if (text.length > 8 && Math.random() < 0.1) {
        startStationaryRip();
        return;
      }

      // Nuisance: Ghost typing
      if (text.length > 0 && text.length % 15 === 0 && Math.random() > 0.5) {
        const msg = GHOST_MESSAGES[Math.floor(Math.random() * GHOST_MESSAGES.length)];
        setText(prev => prev + msg);
      }
    }

    if (e.key === 'Backspace') {
      e.preventDefault();
      if (Math.random() > 0.8) {
        setText(prev => prev + ".");
      } else {
        setText(prev => prev.slice(0, -1));
      }
    }
  };

  const startStationaryRip = () => {
    setPhase("flyCenter");
    setTimeout(() => setPhase("ripping"), 1200);
    setTimeout(() => setPhase("crumpling"), 3500);
    setTimeout(() => setPhase("throwing"), 4500);
    setTimeout(() => onClose(), 5500);
  };

  return (
    <>
      <AnimatePresence>
        {(phase === "idle" || phase === "flyCenter") && (
          <motion.div
            ref={windowRef}
            drag={phase === "idle"}
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={
                phase === "flyCenter" ? {
                    // PHASE 1: FLY TO CENTER & TRANSFORM TO NOTEBOOK
                    top: '50%',
                    left: '50%',
                    x: '-50%',
                    y: '-50%',
                    width: '450px',
                    height: '600px',
                    backgroundColor: '#ffffff',
                    backgroundImage: `
                        repeating-linear-gradient(#fff, #fff 29px, #e1e9f5 29px, #e1e9f5 30px),
                        linear-gradient(90deg, transparent 79px, #ffadad 1px, transparent 2px)
                    `,
                    borderRadius: '0px',
                    border: '1px solid #ccc',
                    boxShadow: '0 20px 80px rgba(0,0,0,0.3)',
                    zIndex: 20000,
                    opacity: 1
                } : { scale: 1, opacity: 1, y: 0, x: 0 }
            }
            transition={{ duration: 1, ease: "circOut" }}
            style={{
              position: 'absolute', width: '550px', height: '400px',
              top: '20%', left: '30%',
              background: 'rgba(20, 20, 30, 0.8)',
              backdropFilter: 'blur(30px) saturate(160%)',
              color: '#fff', borderRadius: '24px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex', flexDirection: 'column', zIndex: 100,
              overflow: 'hidden', fontFamily: "'Inter', sans-serif"
            }}
          >
            {/* WINDOW FRAME (Hides during cinematic) */}
            <AnimatePresence>
              {phase === "idle" && (
                <motion.div 
                    exit={{ opacity: 0, height: 0 }}
                    style={{ padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FileText size={16} color="#0ea5e9" />
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>NuisancePad.exe</span>
                  </div>
                  <X size={14} onClick={onClose} style={{ cursor: 'pointer', opacity: 0.5 }} />
                </motion.div>
              )}
            </AnimatePresence>

            <div 
              tabIndex={0}
              onKeyDown={handleKeyDown}
              style={{
                flex: 1, 
                padding: phase === "idle" ? '30px' : '40px 40px 40px 100px', // Shift for red margin
                background: 'transparent', outline: 'none',
                fontSize: '18px', lineHeight: '30px', 
                color: phase === "idle" ? 'rgba(255,255,255,0.9)' : '#444',
                fontFamily: phase === "idle" ? "'JetBrains Mono', monospace" : "'Indie Flower', cursive, sans-serif",
                position: 'relative', transition: 'all 0.8s ease'
              }}
            >
              {text}
              <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 1 }} style={{ borderLeft: '2px solid #0ea5e9', marginLeft: '2px' }} />
            </div>
            
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Indie+Flower&display=swap');
            `}</style>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- STATIONARY RIP ENGINE (PHASES 2-4) --- */}
      <AnimatePresence>
        {(phase === "ripping" || phase === "crumpling" || phase === "throwing") && (
            <div style={{ position: 'absolute', inset: 0, zIndex: 10000, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ position: 'relative', width: '450px', height: '600px' }}>
                {Array.from({ length: numStrips }).map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ 
                            position: 'absolute',
                            left: i * stripWidth,
                            top: 0,
                            width: stripWidth, 
                            height: 600,
                            background: '#ffffff',
                            backgroundImage: `
                                repeating-linear-gradient(#fff, #fff 29px, #e1e9f5 29px, #e1e9f5 30px),
                                linear-gradient(90deg, transparent ${79 - (i * stripWidth)}px, #ffadad 1px, transparent 2px)
                            `,
                            border: '0px solid #eee',
                            clipPath: "inset(0 0 100% 0)", // Hidden initially (revealed from top)
                            rotate: 0, scale: 1, opacity: 1,
                            boxShadow: '0 0 0px transparent'
                        }}
                        animate={
                            phase === "ripping" ? {
                                // PHASE 2: STATIONARY VERTICAL RIP (Reveal top-to-bottom)
                                clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"],
                                transition: { duration: 1.5, delay: i * 0.08, ease: "easeInOut" }
                            } : phase === "crumpling" ? {
                                // PHASE 3: CRUMPLE TO BALL IN CENTER
                                x: (450/2) - (i * stripWidth) - (stripWidth/2), // Converge to relative center
                                y: 300 - 300, 
                                rotate: [0, 1080],
                                scale: [1, 0.05],
                                borderRadius: '50%',
                                opacity: [1, 1, 0.8],
                                background: '#f0f0f0',
                                filter: 'blur(1px)',
                                transition: { duration: 1, ease: "backIn" }
                            } : {
                                // PHASE 4: THROW OFF-SCREEN
                                x: window.innerWidth + 500,
                                y: -window.innerHeight - 500,
                                rotate: 2000,
                                scale: 0,
                                transition: { duration: 1, ease: "circIn" }
                            }
                        }
                        style={{ overflow: 'hidden' }}
                    >
                        {/* Fake Text Lines */}
                        <div style={{ padding: '40px', opacity: 0.1 }}>
                            {Array.from({ length: 30 }).map((_, j) => (
                                <div key={j} style={{ width: '80%', height: '1px', background: '#000', marginBottom: '29px' }} />
                            ))}
                        </div>
                    </motion.div>
                ))}
                </div>
                
                {/* Shredding Indicator */}
                {phase === "ripping" && (
                    <motion.div 
                        animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.3 }}
                        style={{ position: 'absolute', top: '10%', color: '#ff4444', fontWeight: 900, fontSize: '20px' }}
                    >
                        T-E-A-R-I-N-G
                    </motion.div>
                )}
            </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NuisancePad;
