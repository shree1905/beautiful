import React, { useState, useEffect } from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { X, Hash } from 'lucide-react';

const Calculator = ({ onClose }) => {
  const [display, setDisplay] = useState('');
  const [btns, setBtns] = useState([]);

  // Create the initial jumbled grid
  useEffect(() => {
    const original = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', 'C', '0', '=', '+'];
    setBtns(original);
  }, []);

  // THE NUISANCE: Every time you hover, swap two random buttons
  const shuffleOne = () => {
    setBtns(prev => {
      const newBtns = [...prev];
      const i = Math.floor(Math.random() * newBtns.length);
      const j = Math.floor(Math.random() * newBtns.length);
      // Swap them
      [newBtns[i], newBtns[j]] = [newBtns[j], newBtns[i]];
      return newBtns;
    });
  };

  const handlePress = (val) => {
    if (val === 'C') {
      setDisplay('');
    } else if (val === '=') {
      try {
        // Faulty math logic
        const result = eval(display) + 7.00003;
        setDisplay(result.toFixed(6));
      } catch {
        setDisplay("ERROR");
      }
    } else {
      setDisplay(prev => prev + val);
    }
    // Also shuffle after a successful click!
    shuffleOne();
  };

  return (
    <motion.div
      drag
      dragMomentum={false}
      style={{
        position: 'absolute', top: '100px', left: '300px',
        width: '300px', background: '#1a1a2e', padding: '20px',
        borderRadius: '24px', border: '2px solid #444', color: 'white', zIndex: 1000,
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        <Hash size={16} opacity={0.5} />
        <X size={18} onClick={onClose} style={{ cursor: 'pointer' }} />
      </div>

      <div style={{
        background: '#0f0c29', padding: '15px', borderRadius: '12px',
        textAlign: 'right', marginBottom: '20px', border: '1px solid #333',
        fontSize: '28px', fontFamily: 'monospace', minHeight: '40px'
      }}>
        {display || '0'}
      </div>

      {/* LayoutGroup makes the sliding animation smooth */}
      <LayoutGroup>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '10px'
        }}>
          {btns.map((btn) => (
            <motion.button
              layout // This makes the "puzzle slide" happen
              key={btn}
              onMouseEnter={shuffleOne} // Slide away when mouse enters
              onClick={() => handlePress(btn)}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              style={{
                padding: '20px 0',
                background: isNaN(btn) && btn !== 'C' ? '#302b63' : '#24243e',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 4px 0 #111'
              }}
            >
              {btn}
            </motion.button>
          ))}
        </div>
      </LayoutGroup>

      <p style={{ fontSize: '10px', marginTop: '15px', textAlign: 'center', opacity: 0.4 }}>
        PUZZLE MODE ACTIVE: Good luck clicking.
      </p>
    </motion.div>
  );
};

export default Calculator;