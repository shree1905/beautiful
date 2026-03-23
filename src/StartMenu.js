import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Power, Settings, User, Search } from 'lucide-react';

const StartMenu = ({ isOpen, onClose }) => {
  const [scareTimer, setScareTimer] = useState(null);

  // If the mouse leaves the menu, start a countdown to close it
  const handleMouseLeave = () => {
    const timer = setTimeout(() => {
      onClose();
    }, 1200); // 1.2 seconds to get back in!
    setScareTimer(timer);
  };

  const handleMouseEnter = () => {
    if (scareTimer) {
      clearTimeout(scareTimer);
      setScareTimer(null);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: 500, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 500, opacity: 0 }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{
            position: 'absolute', bottom: '60px', left: '10px',
            width: '300px', height: '450px',
            backgroundColor: 'rgba(15, 15, 25, 0.95)',
            backdropFilter: 'blur(15px)',
            borderRadius: '15px 15px 5px 5px',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '20px', color: 'white', zIndex: 5000,
            display: 'flex', flexDirection: 'column'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', padding: '5px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
            <Search size={18} opacity={0.5} />
            <input placeholder="Search (if you dare)..." style={{ background: 'transparent', border: 'none', color: 'white', outline: 'none', fontSize: '13px' }} />
          </div>

          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '10px', opacity: 0.4, marginBottom: '10px' }}>PINNED (BUT ROTATING)</p>
            {['Edge', 'Notepad', 'Paint', 'Command Prompt'].map((app) => (
              <motion.div 
                key={app}
                whileHover={{ x: 10, color: '#4cd964' }}
                style={{ padding: '10px', cursor: 'pointer', borderRadius: '5px', marginBottom: '5px' }}
              >
                {app}
              </motion.div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid #333', paddingTop: '15px', display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '15px' }}>
              <User size={20} />
              <Settings size={20} />
            </div>
            <Power size={20} color="#ff5f56" style={{ cursor: 'pointer' }} onClick={() => window.location.reload()} />
          </div>
          
          {scareTimer && (
            <motion.div 
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 1.2, ease: "linear" }}
              style={{ height: '3px', background: '#ff5f56', position: 'absolute', bottom: 0, left: 0 }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StartMenu;