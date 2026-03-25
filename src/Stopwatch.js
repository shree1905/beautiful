import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { X, Timer } from 'lucide-react';

const chaosWords = [
  "LOL 😂", "DOG 🐶", "LMAO 🤣", "CAT 🐱", "GREAT DAY 🌞", "NOPE", "WHY?", "404", "HELP", "JUST STOP", "ERROR", "TIME IS A CONSTRUCT"
];

// Use an ID counter for buttons to allow duplicate keys/clones
let nextId = 4;

const Stopwatch = ({ onClose }) => {
  const [display, setDisplay] = useState("0.00s");
  const [isRunning, setIsRunning] = useState(false);
  // Start with standard colored buttons
  const [buttons, setButtons] = useState([
    { id: 1, type: 'Start', color: '#22c55e' }, // Green
    { id: 2, type: 'Stop', color: '#ef4444' },  // Red
    { id: 3, type: 'Reset', color: '#facc15' }  // Yellow
  ]);
  const [jiggle, setJiggle] = useState(0);

  const startTimeRef = useRef(0);
  const fakeElapsedRef = useRef(0);
  const intervalRef = useRef(null);

  const shuffleButtons = () => {
    setButtons(prev => {
      let next = [...prev].sort(() => Math.random() - 0.5);
      
      // 15% chance to clone a random button so there are multiple 'Stops' or 'Starts'
      if (Math.random() < 0.15 && next.length < 8) {
        const toClone = next[Math.floor(Math.random() * next.length)];
        // Give the clone a random color just to confuse them (e.g., a green Stop button)
        const randomColor = ['#22c55e', '#ef4444', '#facc15', '#a855f7', '#3b82f6'][Math.floor(Math.random() * 5)];
        next.push({ id: nextId++, type: toClone.type, color: randomColor });
      }
      return next;
    });
  };

  const startStopwatch = () => {
    // 20% chance Start actually does nothing but aggressively shakes the window
    if (Math.random() < 0.2) {
      setJiggle(Date.now());
      setDisplay("START DELAYED");
      return;
    }

    if (isRunning) return;
    setIsRunning(true);
    startTimeRef.current = Date.now() - (fakeElapsedRef.current * 1000);
    
    intervalRef.current = setInterval(() => {
      let now = Date.now();
      let elapsed = (now - startTimeRef.current) / 1000;

      // EXTREME Chaos time distortion
      const chaosRoll = Math.random();
      if (chaosRoll < 0.15) elapsed += Math.random() * 10; // Jump ahead
      else if (chaosRoll < 0.25) elapsed -= Math.random() * 5; // Jump back
      else if (chaosRoll < 0.28) elapsed = elapsed * -1; // Negative time!
      
      fakeElapsedRef.current = elapsed;

      // Chaos display (shows words instead of time)
      if (Math.random() < 0.2) {
        setDisplay(chaosWords[Math.floor(Math.random() * chaosWords.length)]);
      } else {
        setDisplay(elapsed.toFixed(2) + "s");
      }

      // Shuffle buttons aggressively
      if (Math.random() < 0.25) {
        shuffleButtons();
      }
    }, 150); // fast interval makes the UI insanely nervous
  };

  const stopStopwatch = () => {
    const roll = Math.random();
    if (roll < 0.3) {
      // 30% chance stopping just ignores them
      setDisplay("CAN'T STOP WON'T STOP");
      setJiggle(Date.now());
      shuffleButtons();
      return;
    } else if (roll < 0.5) {
      // 20% chance stopping it actually adds time as a punishment
      fakeElapsedRef.current += 15;
      setDisplay("PUNISHMENT: +15 SECONDS");
      return;
    }

    // Finally let them stop it
    setIsRunning(false);
    clearInterval(intervalRef.current);
    setDisplay(fakeElapsedRef.current.toFixed(2) + "s");
    shuffleButtons();
  };

  const resetStopwatch = () => {
    if (Math.random() < 0.4) {
      // Fake reset
      setDisplay("SIKE.");
      return;
    }
    setIsRunning(false);
    clearInterval(intervalRef.current);
    fakeElapsedRef.current = 0;
    setDisplay("0.00s");
    
    // Reset buttons back to normal
    setButtons([
      { id: nextId++, type: 'Start', color: '#22c55e' },
      { id: nextId++, type: 'Stop', color: '#ef4444' },
      { id: nextId++, type: 'Reset', color: '#facc15' }
    ]);
  };

  const handleBtnClick = (type) => {
    setJiggle(Date.now()); // Jiggle the window on every click attempt
    if (type === 'Start') startStopwatch();
    else if (type === 'Stop') stopStopwatch();
    else resetStopwatch();
  };

  // Cleanup
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <motion.div
      drag
      dragMomentum={false}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        // The jiggle effect triggers anytime a button is clicked or a fake out happens
        x: jiggle ? [0, -15, 15, -10, 10, -5, 5, 0] : 0, 
        rotate: jiggle ? [0, -2, 2, -1, 1, 0] : 0
      }}
      transition={{ duration: 0.4 }}
      style={{
        position: 'absolute', top: '150px', left: '150px',
        width: '360px', background: 'rgba(15, 10, 25, 0.8)', padding: '24px',
        backdropFilter: 'blur(16px)', borderRadius: '24px',
        border: '1px solid rgba(255,255,255,0.1)', color: 'white', zIndex: 1000,
        boxShadow: '0 30px 60px rgba(0,0,0,0.6)', textAlign: 'center',
        display: 'flex', flexDirection: 'column'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a855f7', fontSize: '13px', fontWeight: 'bold' }}>
          <Timer size={16} /> Chaotic Septagon (Max Overdrive)
        </div>
        <X size={18} onClick={onClose} style={{ cursor: 'pointer', color: '#ef4444' }} />
      </div>

      <div style={{ position: 'relative', width: '220px', height: '220px', margin: '20px auto' }}>
        <motion.svg 
          viewBox="0 0 100 100" 
          animate={{ rotate: isRunning ? [0, 360, -360, 720] : 0 }}
          transition={{ repeat: Infinity, duration: isRunning ? Math.random() * 1.5 + 0.5 : 10, ease: "linear" }}
          style={{ width: '100%', height: '100%', filter: 'drop-shadow(0 0 15px rgba(168, 85, 247, 0.5))' }}
        >
          {/* 7-sided polygon */}
          <polygon 
            points="50,5 85,22 97,59 71,95 29,95 3,59 15,22"
            fill="rgba(168, 85, 247, 0.1)" 
            stroke="#a855f7" 
            strokeWidth="3" 
            strokeLinejoin="round"
          />
        </motion.svg>
        
        {/* Time Display */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          fontSize: display.length > 8 ? '20px' : '32px', // shrink text if it's a long sentence
          fontWeight: '900', color: '#fff', textShadow: '0 0 10px #a855f7',
          width: '100%', pointerEvents: 'none', letterSpacing: '-1px'
        }}>
          {display}
        </div>
      </div>

      <LayoutGroup>
        <div style={{ 
          display: 'flex', flexWrap: 'wrap', justifyContent: 'center', 
          gap: '10px', marginTop: '10px', minHeight: '100px'
        }}>
          <AnimatePresence>
            {buttons.map(btn => (
              <motion.button
                key={btn.id}
                layout
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                onClick={() => handleBtnClick(btn.type)}
                onHoverStart={() => {
                  // 20% chance holding your mouse over a button shuffles the whole deck
                  if (Math.random() < 0.2) shuffleButtons(); 
                }}
                whileHover={{ scale: 1.1, rotate: Math.random() * 10 - 5 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                style={{
                  padding: '12px 15px', borderRadius: '12px', border: 'none',
                  background: `${btn.color}33`, // slightly transparent background
                  border: `1px solid ${btn.color}`,
                  color: btn.color,  // Text matches the border color, NOT the action!
                  fontWeight: 'bold', cursor: 'pointer', flex: '1 1 calc(33% - 10px)',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  minWidth: '70px',
                  userSelect: 'none'
                }}
              >
                {btn.type}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </LayoutGroup>
    </motion.div>
  );
};

export default Stopwatch;
