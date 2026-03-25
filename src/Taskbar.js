import React, { useState, useEffect } from 'react';
import { Search, Wifi, Volume2, Shield } from 'lucide-react';
import BatteryNuisance from './BatteryNuisance';

const Taskbar = ({ onStartToggle, onVolumeClick, onHoverStart, onHoverEnd }) => {
  const [holdProgress, setHoldProgress] = useState(0);
  const [time, setTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const startCharging = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      if (progress <= 100) setHoldProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        onStartToggle();
        setTimeout(() => setHoldProgress(0), 200);
      }
    }, 40);

    const stopCharging = () => {
      clearInterval(interval);
      setHoldProgress(0);
      window.removeEventListener('mouseup', stopCharging);
    };
    window.addEventListener('mouseup', stopCharging);
  };

  return (
    <div style={{
      position: 'fixed', bottom: 0, width: '100%', height: '48px',
      background: 'rgba(10, 10, 15, 0.95)', backdropFilter: 'blur(12px)',
      borderTop: '1px solid rgba(255,255,255,0.1)',
      display: 'flex', alignItems: 'center', padding: '0 10px',
      zIndex: 9999, justifyContent: 'space-between', color: 'white'
    }}>

      {/* LEFT SIDE: START & SEARCH */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div
          onMouseDown={startCharging}
          style={{
            width: '36px', height: '36px', borderRadius: '4px',
            background: holdProgress > 0 ? `linear-gradient(to top, #4cd964 ${holdProgress}%, #222 ${holdProgress}%)` : '#222',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', border: '1px solid #333', transition: 'transform 0.1s'
          }}
        >
          <div style={{ width: '16px', height: '16px', background: 'white', opacity: 0.8 }} />
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.05)',
          padding: '0 12px', borderRadius: '20px', height: '32px', width: '200px',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <Search size={14} style={{ opacity: 0.5, marginRight: '8px' }} />
          <input
            placeholder="Type to search..."
            style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '12px', outline: 'none', width: '100%' }}
          />
        </div>
      </div>

      {/* RIGHT SIDE: SYSTEM TRAY */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingRight: '10px' }}>
        <div style={{ display: 'flex', gap: '12px', opacity: 0.7 }}>
          <Shield size={16} />
          <Wifi size={16} />
          <BatteryNuisance onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />
        </div>

        <div
          onClick={onVolumeClick}
          style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', padding: '4px 8px', borderRadius: '4px', background: 'rgba(255,255,255,0.05)' }}
        >
          <Volume2 size={16} />
          <span style={{ fontSize: '11px', fontWeight: 'bold' }}>VOL</span>
        </div>

        <div style={{ textAlign: 'right', minWidth: '60px' }}>
          <div style={{ fontSize: '12px', fontWeight: '500' }}>{time}</div>
          <div style={{ fontSize: '10px', opacity: 0.5 }}>3/22/2026</div>
        </div>
      </div>
    </div>
  );
};

export default Taskbar;