import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Hash } from 'lucide-react';

const ResistantIcon = ({ onOpen }) => {
  const [clicks, setClicks] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleTouch = () => {
    if (clicks < 2) {
      // Jump to a new spot
      setPos({ 
        x: Math.random() * 300 - 150, 
        y: Math.random() * 300 - 150 
      });
      setClicks(clicks + 1);
    } else {
      // Finally open
      onOpen();
      setClicks(0);
      setPos({ x: 0, y: 0 });
    }
  };

  return (
    <motion.div
      animate={{ x: pos.x, y: pos.y }}
      onClick={handleTouch}
      style={{
        width: '80px', display: 'flex', flexDirection: 'column',
        alignItems: 'center', cursor: 'pointer', userSelect: 'none'
      }}
    >
      <div style={{
        width: '50px', height: '50px', background: clicks > 0 ? '#ff5f56' : 'rgba(255,255,255,0.1)',
        borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <Hash size={30} color="white" />
      </div>
      <span style={{ color: 'white', fontSize: '11px', marginTop: '5px' }}>
        {clicks > 0 ? `Catch me! (${3 - clicks})` : 'Calculator.exe'}
      </span>
    </motion.div>
  );
};

export default ResistantIcon;