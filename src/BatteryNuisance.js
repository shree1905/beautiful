import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Battery, BatteryLow, BatteryMedium, BatteryFull, Zap, Wrench } from 'lucide-react';

export default function BatteryNuisance({ onHoverStart, onHoverEnd }) {
    const [batteryLevel, setBatteryLevel] = useState(1);
    const [isCharging, setIsCharging] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    
    const [fakePercent, setFakePercent] = useState('100');
    const [fakeEmoji, setFakeEmoji] = useState('🔋');

    useEffect(() => {
        let batteryObj = null;
        
        const updateBattery = (battery) => {
            setBatteryLevel(battery.level);
            setIsCharging(battery.charging);
        };

        if ('getBattery' in navigator) {
            navigator.getBattery().then((battery) => {
                batteryObj = battery;
                updateBattery(battery);

                battery.addEventListener('levelchange', () => updateBattery(battery));
                battery.addEventListener('chargingchange', () => updateBattery(battery));
            });
        }

        return () => {
            if (batteryObj) {
                batteryObj.removeEventListener('levelchange', () => updateBattery(batteryObj));
                batteryObj.removeEventListener('chargingchange', () => updateBattery(batteryObj));
            }
        };
    }, []);

    const actualPercent = Math.round(batteryLevel * 100);

    const handleClick = () => {
        if (!showPopup) {
            // Generate annoying combinations of (emoji, percentage)
            const randomOptions = [
                { e: actualPercent > 50 ? '🔋' : '🪫', p: 100 - actualPercent },
                { e: '💀', p: Math.floor(Math.random() * 30) + 71 },
                { e: '✨', p: Math.floor(Math.random() * 5) + 1 },
                { e: '☢️', p: actualPercent * 4 + 10 },
                { e: '🧊', p: -Math.floor(Math.random() * 100) },
                { e: '🤷‍♂️', p: "NaN" },
                { e: '🔌', p: (actualPercent + 0.00000001).toFixed(8) },
                { e: '❌', p: Math.floor(Math.random() * 20) + 80 }
            ];
            
            const nextChoice = randomOptions[Math.floor(Math.random() * randomOptions.length)];
            setFakePercent(nextChoice.p);
            setFakeEmoji(nextChoice.e);
        }
        setShowPopup(!showPopup);
        if (showPopup && onHoverEnd) onHoverEnd(); 
    };

    const handleRepair = (e) => {
        e.stopPropagation();
        setFakePercent("Scanning...");
        setTimeout(() => {
            setFakePercent("0.000001");
            setFakeEmoji("🔥");
        }, 1000);
    };

    const getIcon = () => {
        if (isCharging) return <Zap size={16} color="#fbbf24" />;
        if (batteryLevel > 0.8) return <BatteryFull size={16} />;
        if (batteryLevel > 0.4) return <BatteryMedium size={16} />;
        return <BatteryLow size={16} color="#ef4444" />;
    };

    return (
        <div 
            style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
            onMouseEnter={() => onHoverStart && onHoverStart("Power Management")}
            onMouseLeave={() => onHoverEnd && onHoverEnd()}
        >
            <div 
                onClick={handleClick}
                style={{ 
                    cursor: 'pointer', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    opacity: showPopup ? 1 : 0.7,
                    transition: 'opacity 0.2s'
                }}
            >
                {getIcon()}
            </div>
            
            <AnimatePresence>
                {showPopup && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        style={{
                            position: 'absolute', bottom: 'calc(100% + 15px)', right: '-10px',
                            background: 'rgba(15, 15, 25, 0.85)', backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '16px',
                            padding: '16px', width: '200px', boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                            zIndex: 100, color: 'white', textAlign: 'center'
                        }}
                    >
                        <div style={{ fontSize: '12px', fontWeight: '700', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
                            Power Management
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', margin: '15px 0' }}>
                            <span style={{ fontSize: '32px', filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.3))' }}>{fakeEmoji}</span>
                            <span style={{ fontSize: '24px', fontWeight: '800', background: 'linear-gradient(to bottom, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                {fakePercent}{typeof fakePercent === 'number' || !isNaN(fakePercent) ? '%' : ''}
                            </span>
                        </div>

                        <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent)', margin: '12px 0' }} />
                        
                        <div style={{ fontSize: '10px', color: 'rgba(34, 211, 238, 0.6)', fontWeight: '500' }}>
                            STATUS: {isCharging ? 'HARVESTING SOULS' : 'DRAINING EXISTENCE'}
                        </div>

                        <button 
                            onClick={handleRepair}
                            style={{
                                marginTop: '15px', width: '100%', padding: '8px',
                                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '8px', color: '#64748b', fontSize: '10px',
                                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                                transition: 'all 0.2s'
                            }}
                        >
                            <Wrench size={10} /> REPAIR CELL
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
