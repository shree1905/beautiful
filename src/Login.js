import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, AlertTriangle, CheckCircle2, Lock } from 'lucide-react';

const calculateWeight = (text) => {
  return text.toLowerCase().split('').reduce((sum, char) => {
    if (char >= 'a' && char <= 'z') {
      return sum + (char.charCodeAt(0) - 96);
    }
    // Numbers and symbols weigh 0
    return sum;
  }, 0);
};

const WeightLogin = ({ onLogin }) => {
  const [targetWeight, setTargetWeight] = useState(0);
  const [password, setPassword] = useState('');
  const [currentWeight, setCurrentWeight] = useState(0);
  const [isOverloaded, setIsOverloaded] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    // Generate a random target weight on mount
    generateNewTarget();
  }, []);

  const generateNewTarget = () => {
    setTargetWeight(Math.floor(Math.random() * 80) + 20); // Between 20kg and 100kg
  };

  const handleChange = (e) => {
    if (isOverloaded || isSuccess) return;

    const val = e.target.value;
    setPassword(val);
    
    const weight = calculateWeight(val);
    setCurrentWeight(weight);

    if (weight === targetWeight) {
      handleSuccess();
    } else if (weight > targetWeight) {
      handleOverload();
    }
  };

  const handleSuccess = () => {
    setIsSuccess(true);
    setTimeout(() => {
      if (onLogin) onLogin();
    }, 1500); // Wait 1.5s then log in
  };

  const handleOverload = () => {
    setIsOverloaded(true);
    
    // Annoying audio cue
    try {
      const audio = new Audio('/sounds/fah.mp3'); // from the hue game/robot sounds
      audio.volume = 0.5;
      audio.play().catch(() => {}); // silently fail if blocked
    } catch(e) {}

    setTimeout(() => {
      setIsOverloaded(false);
      setPassword('');
      setCurrentWeight(0);
      generateNewTarget(); // Frustratingly change the target if they fail
    }, 1500);
  };

  const percentage = Math.min((currentWeight / targetWeight) * 100, 100);
  
  // Theming colors to match desktop
  const barColor = isOverloaded ? '#ef4444' : isSuccess ? '#4ade80' : '#22d3ee';
  const glow = isOverloaded ? '0 0 20px rgba(239,68,68,0.5)' : isSuccess ? '0 0 20px rgba(74,222,128,0.5)' : '0 0 20px rgba(34,211,238,0.3)';

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 99999,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Inter', sans-serif"
    }}>
      {/* Fallback dark overlay just in case */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(6, 0, 16, 0.6)', backdropFilter: 'blur(3px)' }} />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={isOverloaded 
          ? { x: [-10, 10, -10, 10, -5, 5, 0], scale: 1, opacity: 1, filter: 'saturate(2)' } 
          : { scale: 1, opacity: 1 }
        }
        transition={{ duration: isOverloaded ? 0.4 : 0.6 }}
        style={{
          width: '420px', padding: '40px', background: 'rgba(255,255,255,0.02)',
          backdropFilter: 'blur(16px)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)',
          textAlign: 'center', boxShadow: '0 40px 100px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(255,255,255,0.05)',
          position: 'relative', overflow: 'hidden'
        }}
      >
        <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: `radial-gradient(circle at 50% 50%, ${barColor}11 0%, transparent 50%)`, pointerEvents: 'none' }} />

        {/* HEADER */}
        <div style={{ marginBottom: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ 
            width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(0,0,0,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '15px',
            border: `1px solid ${barColor}44`, boxShadow: glow
          }}>
            {isSuccess ? <CheckCircle2 color={barColor} size={30} /> : isOverloaded ? <AlertTriangle color={barColor} size={30} /> : <Lock color={barColor} size={30} />}
          </div>
          <h2 style={{ color: 'white', margin: 0, fontSize: '22px', fontWeight: '600', letterSpacing: '-0.5px' }}>
            System Authenticated
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginTop: '8px' }}>
            Enter your password to proceed.
          </p>
        </div>

        {/* INSTRUCTIONS */}
        <div style={{ 
          background: 'rgba(0,0,0,0.4)', borderRadius: '12px', padding: '16px', marginBottom: '25px',
          border: '1px dashed rgba(255,255,255,0.1)'
        }}>
          <p style={{ color: '#fff', fontSize: '14px', margin: 0 }}>
            Target Weight: <strong style={{ color: '#22d3ee', fontSize: '18px' }}>{targetWeight} kg</strong>
          </p>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px', marginTop: '8px', lineHeight: '1.4' }}>
            (A = 1kg, B = 2kg, C = 3kg...)<br/>
            Your password must weigh exactly {targetWeight} kg.
          </p>
        </div>

        {/* PASSWORD INPUT */}
        <div style={{ position: 'relative', marginBottom: '30px' }}>
          <input
            type="text" // Shown as text so they can see the letters!
            value={password}
            onChange={handleChange}
            placeholder="Type carefully..."
            disabled={isSuccess || isOverloaded}
            style={{
              width: '100%', padding: '16px 20px', background: 'rgba(0,0,0,0.5)',
              border: `1px solid ${barColor}44`, borderRadius: '12px', color: 'white',
              fontSize: '16px', outline: 'none', textAlign: 'center',
              boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)', transition: 'all 0.3s',
              fontFamily: 'monospace', letterSpacing: '2px', boxSizing: 'border-box'
            }}
          />
        </div>

        {/* SCALE VISUALIZER */}
        <div style={{ position: 'relative' }}>
          <div style={{ 
            height: '14px', background: 'rgba(0,0,0,0.6)', borderRadius: '7px', 
            overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.4)'
          }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%`, backgroundColor: barColor }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              style={{ height: '100%', boxShadow: glow }}
            />
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '12px', fontWeight: 'bold' }}>
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>0 kg</span>
            <span style={{ color: isOverloaded ? '#ef4444' : isSuccess ? '#4ade80' : 'white', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Scale size={14} /> {currentWeight} kg
            </span>
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>{targetWeight} kg</span>
          </div>

          <AnimatePresence>
            {isOverloaded && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                style={{ color: '#ef4444', fontSize: '13px', fontWeight: 'bold', marginTop: '15px' }}
              >
                OVERLOADED! Scale Broken!
              </motion.div>
            )}
            {isSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                style={{ color: '#4ade80', fontSize: '13px', fontWeight: 'bold', marginTop: '15px' }}
              >
                ACCESS GRANTED.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default WeightLogin;
