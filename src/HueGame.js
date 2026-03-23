import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, RotateCcw } from 'lucide-react';

const HueGame = ({ onClose }) => {
  const [tries, setTries] = useState(3);
  // FIXED: Added backticks and quotes for the HSL string
  const [color, setColor] = useState(`hsl(${Math.floor(Math.random() * 360)}, 60%, 45%)`);
  const [gameOver, setGameOver] = useState(false);
  const [showRetry, setShowRetry] = useState(false);

  // Play "eh" only once when window opens
  useEffect(() => {
    const audio = new Audio('/sounds/eh.mp3');
    audio.play().catch(() => console.log("Interaction needed for audio"));
  }, []);

  const handleTileClick = (e) => {
    e.stopPropagation(); 
    if (gameOver) return;

    if (tries > 1) {
      setTries(prev => prev - 1);
    } else {
      setTries(0);
      setGameOver(true);
      
      const audio = new Audio('/sounds/fah.mp3');
      audio.play();

      setTimeout(() => {
        setShowRetry(true);
      }, 1800);
    }
  };

  const resetGame = (e) => {
    e.stopPropagation();
    setTries(3);
    setGameOver(false);
    setShowRetry(false);
    // FIXED: Added backticks here too
    setColor(`hsl(${Math.floor(Math.random() * 360)}, 60%, 45%)`);
    new Audio('/sounds/eh.mp3').play();
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0, x: "-50%", y: "-50%" }}
      animate={gameOver 
        ? { x: ["-50%", "-51%", "-49%", "-51%", "-49%", "-50%"], opacity: 1, scale: 1 } 
        : { scale: 1, opacity: 1, x: "-50%", y: "-50%" }
      }
      style={{
        position: 'absolute', 
        top: '50%', 
        left: '50%',
        width: '380px', 
        height: '620px', 
        background: '#0a0a0a',
        borderRadius: '16px', 
        border: '1px solid #333',
        display: 'flex', 
        flexDirection: 'column', 
        zIndex: 9999,
        boxShadow: '0 40px 80px rgba(0,0,0,0.9)', 
        overflow: 'hidden'
      }}
    >
      {/* HEADER */}
      <div style={{ padding: '15px', background: gameOver ? '#311' : '#111', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #222' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#666', fontSize: '10px' }}>
          <AlertCircle size={14} color={gameOver ? "#ff5f56" : "#4cd964"} /> HUE_TEST_V1
        </div>
        <X size={18} color="#444" cursor="pointer" onClick={(e) => { e.stopPropagation(); onClose(); }} />
      </div>

      <div style={{ padding: '30px', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          {[...Array(3)].map((_, i) => (
            <div key={i} style={{ width: '12px', height: '12px', borderRadius: '50%', background: i < tries ? '#4cd964' : '#222' }} />
          ))}
        </div>

        <h2 style={{ color: 'white', fontSize: '20px', fontWeight: '300' }}>{gameOver ? "SYSTEM REJECTED" : "Identify the Pixel"}</h2>
        <p style={{ color: gameOver ? '#ff5f56' : '#888', fontSize: '14px', marginBottom: '30px' }}>{gameOver ? "FAHHH!" : "Choose wisely."}</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', width: '100%', opacity: gameOver ? 0.2 : 1 }}>
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} onClick={handleTileClick} style={{ background: color, aspectRatio: '1/1', borderRadius: '4px', cursor: 'pointer' }} />
          ))}
        </div>

        {showRetry && (
          <motion.button 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            onClick={resetGame}
            style={{ 
                marginTop: '30px', 
                background: '#ff5f56', 
                color: 'white', 
                border: 'none', 
                padding: '12px 24px', 
                borderRadius: '20px', 
                cursor: 'pointer', 
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center'
            }}
          >
            <RotateCcw size={14} style={{ marginRight: '8px' }} /> RETRY
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default HueGame;