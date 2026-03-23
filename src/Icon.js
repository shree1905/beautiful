import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Icon = ({ name, icon: IconComponent, onOpen, isCatchable = false }) => {
  const [clicks, setClicks] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isEscaping, setIsEscaping] = useState(false);

  const dodge = () => {
    if (!isCatchable) return;
    
    setIsEscaping(true);
    const margin = 150;
    // We stay 150px away from edges so it never "hides"
    setPos({
      x: Math.random() * (window.innerWidth - margin),
      y: Math.random() * (window.innerHeight - margin - 100)
    });
  };

  const handleCaught = (e) => {
    e.stopPropagation();
    
    if (!isCatchable) {
      onOpen(e);
      return;
    }

    if (name === "Calculator.exe") {
      if (clicks < 2) {
        setClicks(prev => prev + 1);
        dodge();
      } else {
        onOpen(e);
        resetIcon();
      }
    } else {
      onOpen(e);
      resetIcon();
    }
  };

  const resetIcon = () => {
    setIsEscaping(false);
    setClicks(0);
    setPos({ x: 0, y: 0 });
  };

  // --- THE PHYSICS TWEAK ---
  const isCalc = name === "Calculator.exe";
  const springConfig = isCalc 
    ? { stiffness: 25, damping: 35 } // "Underwater" mode: Very slow and heavy
    : { stiffness: 60, damping: 25 }; // "Gliding" mode: Smooth but faster

  return (
    <motion.div
      animate={isEscaping ? { 
        left: pos.x, 
        top: pos.y, 
        position: 'fixed' 
      } : { 
        y: [0, -4, 0],
        position: 'relative' 
      }}
      
      // Increased delay to 150ms. 
      // This gives you a massive window to click before it moves.
      onMouseEnter={() => {
        setTimeout(() => dodge(), 150);
      }}
      
      transition={{ 
        type: "spring", 
        ...springConfig,
        y: { repeat: Infinity, duration: 2.5, ease: "easeInOut" } 
      }}
      
      onClick={handleCaught}
      style={{
        width: '80px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        cursor: 'pointer',
        zIndex: isEscaping ? 9999 : 1,
        userSelect: 'none',
        padding: '15px' // Bigger clickable "hitbox"
      }}
    >
      <div style={{
        width: '55px',
        height: '55px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '15px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid rgba(255,255,255,0.2)',
        boxShadow: isEscaping ? '0 10px 30px rgba(0, 0, 0, 0.2)' : 'none'
      }}>
        <IconComponent size={30} color="white" />
      </div>
      <span style={{ 
        color: 'white', 
        fontSize: '11px', 
        marginTop: '8px',
        padding: '2px 6px',
        borderRadius: '4px'
      }}>
        {isEscaping && isCalc ? `(${3 - clicks})` : name}
      </span>
    </motion.div>
  );
};

export default Icon;