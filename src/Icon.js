import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

const Icon = ({ name, icon: IconComponent, onOpen, isCatchable = false, id, color = "#ffffff", onHoverStart, onHoverEnd }) => {
  const [clicks, setClicks] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isEscaping, setIsEscaping] = useState(false);

  // 3D Tilt Values
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-40, 40], [15, -15]);
  const rotateY = useTransform(x, [-40, 40], [-15, 15]);

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    if (onHoverEnd) onHoverEnd();
    x.set(0);
    y.set(0);
  }

  const dodge = () => {
    if (!isCatchable) return;
    setIsEscaping(true);
    const margin = 150;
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
    const isCalculator = name.toLowerCase().includes("calculator");
    if (isCalculator && clicks < 2) {
      setClicks(prev => prev + 1);
      dodge();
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

  const isCalculator = name.toLowerCase().includes("calculator");
  const springConfig = isCalculator
    ? { stiffness: 20, damping: 30 }
    : { stiffness: 45, damping: 20 };

  return (
    <motion.div
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      animate={isEscaping ? {
        left: pos.x,
        top: pos.y,
        position: 'fixed'
      } : {
        y: [0, -6, 0],
        position: 'relative'
      }}
      onMouseEnter={() => {
        if (onHoverStart) onHoverStart(name);
        if (isCatchable) {
          setTimeout(() => dodge(), 220);
        }
      }}
      transition={{
        type: "spring",
        ...springConfig,
        y: { repeat: Infinity, duration: 3, ease: "easeInOut" }
      }}
      onClick={handleCaught}
      id={id}
      style={{
        width: '90px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        cursor: 'pointer',
        zIndex: isEscaping ? 9999 : 1,
        userSelect: 'none',
        padding: '20px',
        perspective: '1000px'
      }}
    >
      <motion.div 
        style={{
          width: '60px',
          height: '60px',
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(12px)',
          borderRadius: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: isEscaping 
            ? `0 15px 35px rgba(0, 0, 0, 0.4), 0 0 15px ${color}44` 
            : '0 4px 15px rgba(0, 0, 0, 0.1)',
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d'
        }}
        whileHover={{ 
          scale: 1.1, 
          boxShadow: `0 0 25px ${color}66`,
          borderColor: `${color}99`,
          background: 'rgba(255, 255, 255, 0.1)'
        }}
      >
        <div style={{ transform: 'translateZ(20px)' }}>
          <IconComponent size={32} color={color} style={{ filter: `drop-shadow(0 0 8px ${color}aa)` }} />
        </div>
      </motion.div>
      <span style={{
        color: 'white',
        fontSize: '11px',
        marginTop: '10px',
        fontWeight: '500',
        textShadow: '0 2px 4px rgba(0,0,0,0.5)',
        opacity: 0.9
      }}>
        {isEscaping && isCalculator ? `(${3 - clicks})` : name}
      </span>
    </motion.div>
  );
};

export default Icon;