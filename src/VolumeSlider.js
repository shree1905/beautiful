import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Volume2, AlertCircle } from 'lucide-react';

const VolumeSlider = () => {
  const [volume, setVolume] = useState(0);
  const [isReady, setIsReady] = useState(true); 
  const controls = useAnimation();

  // THE LEAK: Slow and steady
  useEffect(() => {
    const leak = setInterval(() => {
      setVolume((prev) => (prev > 0 ? Math.max(0, prev - 0.5) : 0));
    }, 300);
    return () => clearInterval(leak);
  }, []);

  const handleDrag = (event, info) => {
    // info.offset.y is how many pixels you moved from where you started clicking
    const distanceMoved = info.offset.y;

    // If you pull UP (-70 pixels or more) and the pump is ready
    if (distanceMoved < -70 && isReady) {
      setVolume((prev) => Math.min(100, prev + 10)); // +10% per pump
      setIsReady(false); // Lock it
      
      // Visual feedback: Pump glows green when successful
      controls.start({ 
        backgroundColor: '#4cd964',
        scale: 1.2,
        transition: { duration: 0.1 } 
      });
    }

    // Reset the "Ready" state when you push it back down
    if (distanceMoved > -10) {
      setIsReady(true);
      controls.start({ backgroundColor: '#ffffff', scale: 1 });
    }
  };

  return (
    <div style={{
      position: 'absolute', bottom: '80px', right: '40px',
      width: '160px', height: '480px', backgroundColor: 'rgba(10, 10, 20, 0.98)',
      borderRadius: '24px', border: '2px solid #333', 
      display: 'flex', flexDirection: 'column', alignItems: 'center', 
      justifyContent: 'flex-end', padding: '20px', color: 'white', zIndex: 1000
    }}>
      
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <div style={{ fontSize: '32px', fontWeight: '900', color: isReady ? '#4cd964' : '#ff9f0a' }}>
          {Math.floor(volume)}%
        </div>
        <div style={{ fontSize: '10px', opacity: 0.5 }}>{isReady ? "PULL UP" : "PUSH DOWN"}</div>
      </div>

      {/* THE PUMP TRACK */}
      <div style={{ height: '220px', width: '10px', background: '#222', borderRadius: '5px', position: 'relative', marginBottom: '40px' }}>
        
        {/* THE DRAGGABLE HANDLE */}
        <motion.div
          drag="y"
          dragConstraints={{ top: -160, bottom: 0 }}
          dragElastic={0}
          onDrag={handleDrag}
          animate={controls}
          style={{
            width: '80px', height: '30px', background: '#fff',
            borderRadius: '15px', cursor: 'grab', position: 'absolute',
            left: '-35px', bottom: '0px', display: 'flex', 
            alignItems: 'center', justifyContent: 'center', color: '#000',
            fontWeight: 'bold', fontSize: '10px'
          }}
        >
          PUMP
        </motion.div>
      </div>

      {/* THE TANK */}
      <div style={{
        width: '70px', height: '150px', background: '#000',
        borderRadius: '10px', overflow: 'hidden', display: 'flex',
        flexDirection: 'column-reverse', border: '3px solid #333'
      }}>
        <motion.div 
          animate={{ height: `${volume}%` }}
          style={{ width: '100%', background: 'linear-gradient(#2ecc71, #27ae60)' }} 
        />
      </div>

      <Volume2 size={20} style={{ marginTop: '20px', opacity: 0.5 }} />
    </div>
  );
};

export default VolumeSlider;