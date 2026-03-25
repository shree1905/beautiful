import React, { useState, useRef, useEffect } from 'react';
import Webcam from "react-webcam";
import { motion } from "framer-motion";
import { X, Camera, Video, Settings, Zap, Grid3x3, RotateCcw } from "lucide-react";
import { getRandomNuisance, svgToDataURL } from './NuisanceImages';
import { getRandomMemeText } from './MemeTexts';

const HostileCam = ({ onClose, onCaptureImage }) => {
    const [filter, setFilter] = useState("none");
    const [memeText, setMemeText] = useState(getRandomMemeText());
    const [timer, setTimer] = useState(0);
    const [timerActive, setTimerActive] = useState(false);
    const [flashEnabled, setFlashEnabled] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [memeEnabled, setMemeEnabled] = useState(true);
    const webcamRef = useRef(null);

    // Change meme text every 2-3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setMemeText(getRandomMemeText());
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    // Timer countdown
    useEffect(() => {
        if (!timerActive || timer <= 0) return;
        const countdown = setInterval(() => {
            setTimer(t => t - 1);
        }, 1000);
        return () => clearInterval(countdown);
    }, [timerActive, timer]);

    // Funny & Chaotic Filters
    const filterStyles = {
        none: "",
        melt: "url(#hostile-goo)",
        fried: "contrast(300%) brightness(150%) saturate(500%)",
        ghost: "invert(1) hue-rotate(180deg) opacity(0.7)",
        psycho: "hue-rotate(90deg) saturate(200%) brightness(1.2)",
        bw: "grayscale(100%)",
        sepia: "sepia(100%)",
        funky: "contrast(150%) hue-rotate(45deg) saturate(300%)",
        dizzy: "brightness(0.8) contrast(180%)",
        neon: "drop-shadow(0 0 10px #00ff00) brightness(1.5) contrast(200%)",
    };

    const filters = [
        { name: "none", label: "Normal" },
        { name: "bw", label: "B&W" },
        { name: "sepia", label: "Sepia" },
        { name: "fried", label: "Fried" },
        { name: "ghost", label: "Ghost" },
        { name: "psycho", label: "Psycho" },
        { name: "neon", label: "Neon" },
        { name: "dizzy", label: "Dizzy" },
    ];

    // Capture a photo (but save a nuisance image instead!)
    const capturePhoto = () => {
        if (timer > 0) {
            setTimerActive(true);
            return;
        }
        const nuisance = getRandomNuisance();
        const dataUrl = svgToDataURL(nuisance.svg);
        onCaptureImage({ src: dataUrl, name: nuisance.name, type: 'photo', meme: memeText });
        if (flashEnabled) {
            // Flash effect
            const flash = document.createElement('div');
            flash.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:white;z-index:9999;animation:fadeOut 0.3s';
            document.body.appendChild(flash);
            setTimeout(() => flash.remove(), 300);
        }
    };

    // Capture a video (but save a nuisance image instead!)
    const captureVideo = () => {
        if (timer > 0) {
            setTimerActive(true);
            return;
        }
        const nuisance = getRandomNuisance();
        const dataUrl = svgToDataURL(nuisance.svg);
        onCaptureImage({ src: dataUrl, name: nuisance.name, type: 'video', meme: memeText });
    };

    return (
        <motion.div
            drag
            dragMomentum={false}
            className="camera-window"
            style={{
                width: 500,
                height: 700,
                background: "#000",
                position: "absolute",
                zIndex: 100,
                borderRadius: '20px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                border: '2px solid #333',
                boxShadow: '0 0 40px rgba(0,0,0,0.9)'
            }}
        >
            {/* Top Status Bar */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 16px',
                background: 'rgba(0,0,0,0.4)',
                backdropFilter: 'blur(10px)',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                zIndex: 10
            }}>
                <div style={{ color: '#fff', fontSize: '12px' }}>
                    {flashEnabled ? '⚡' : ''}
                </div>
                <div style={{ color: '#aaa', fontSize: '11px' }}>
                    {timer > 0 && <span>⏱️ {timer}s</span>}
                </div>
                <X
                    size={20}
                    onClick={onClose}
                    style={{ cursor: 'pointer', color: '#fff' }}
                />
            </div>

            {/* Main Camera Feed */}
            <div style={{
                flex: 1,
                position: 'relative',
                overflow: 'hidden',
                background: '#000'
            }}>
                <Webcam
                    ref={webcamRef}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: 'cover',
                        filter: filterStyles[filter]
                    }}
                />

                {/* Timer Overlay */}
                {timerActive && timer > 0 && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 100 }}
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            fontSize: '70px',
                            fontWeight: 'bold',
                            color: '#fff',
                            textShadow: '0 0 20px rgba(255,255,255,0.8)',
                            zIndex: 20
                        }}
                    >
                        {timer}
                    </motion.div>
                )}

                {/* Meme Text Overlay - Bottom Right */}
                {memeEnabled && (
                    <motion.div
                        key={memeText}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        style={{
                            position: 'absolute',
                            bottom: '80px',
                            right: '16px',
                            maxWidth: '180px',
                            background: 'rgba(0, 0, 0, 0.7)',
                            color: '#fff',
                            padding: '10px 14px',
                            borderRadius: '8px',
                            fontSize: '12px',
                            fontWeight: 'bold',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            zIndex: 15,
                            textAlign: 'center',
                            backdropFilter: 'blur(5px)',
                            lineHeight: '1.3'
                        }}
                    >
                        {memeText}
                    </motion.div>
                )}

                {/* Grid Overlay (optional) */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                    backgroundSize: '33.33% 33.33%',
                    pointerEvents: 'none',
                    zIndex: 5
                }} />
            </div>

            {/* Bottom Control Bar */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 20px 24px',
                background: 'rgba(0,0,0,0.5)',
                backdropFilter: 'blur(10px)',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                zIndex: 10
            }}>
                {/* Left Controls */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    alignItems: 'center'
                }}>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '50%',
                            border: 'none',
                            background: 'rgba(255,255,255,0.2)',
                            color: '#fff',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '18px',
                            transition: 'all 0.2s',
                            backdropFilter: 'blur(5px)'
                        }}
                        title="Filters"
                    >
                        🔲
                    </button>
                    <span style={{ color: '#aaa', fontSize: '9px' }}>Filters</span>
                </div>

                {/* Center - Main Shutter Button */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={capturePhoto}
                    style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        border: '4px solid rgba(255,255,255,0.8)',
                        background: '#ff4444',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s',
                        boxShadow: '0 0 20px rgba(255, 68, 68, 0.6)',
                        position: 'relative'
                    }}
                    title="Take Photo"
                >
                    <div style={{
                        width: '60%',
                        height: '60%',
                        borderRadius: '50%',
                        background: '#ff3333',
                        boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.3)'
                    }} />
                </motion.button>

                {/* Right Controls */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    alignItems: 'center'
                }}>
                    <button
                        onClick={() => setMemeEnabled(!memeEnabled)}
                        style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '50%',
                            border: 'none',
                            background: memeEnabled ? 'rgba(255, 107, 157, 0.4)' : 'rgba(255,255,255,0.2)',
                            color: '#fff',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '18px',
                            transition: 'all 0.2s',
                            backdropFilter: 'blur(5px)'
                        }}
                        title="Meme Text"
                    >
                        😜
                    </button>
                    <span style={{ color: '#aaa', fontSize: '9px' }}>Meme</span>
                </div>
            </div>

            {/* Filters Slide-in Panel */}
            {showFilters && (
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    style={{
                        position: 'absolute',
                        bottom: '120px',
                        left: '20px',
                        right: '20px',
                        background: 'rgba(0,0,0,0.8)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px',
                        padding: '12px',
                        zIndex: 20
                    }}
                >
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '8px',
                        marginBottom: '10px'
                    }}>
                        {filters.map(f => (
                            <button
                                key={f.name}
                                onClick={() => setFilter(f.name)}
                                style={{
                                    padding: '10px 6px',
                                    background: filter === f.name ? 'rgba(100, 200, 255, 0.6)' : 'rgba(255,255,255,0.1)',
                                    color: '#fff',
                                    border: filter === f.name ? '1px solid #64c8ff' : '1px solid rgba(255,255,255,0.2)',
                                    borderRadius: '8px',
                                    fontSize: '11px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    backdropFilter: 'blur(5px)'
                                }}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>
                    <div style={{
                        display: 'flex',
                        gap: '8px',
                        borderTop: '1px solid rgba(255,255,255,0.1)',
                        paddingTop: '10px'
                    }}>
                        <button
                            onClick={() => { setTimer(3); setTimerActive(true); }}
                            style={{
                                flex: 1,
                                padding: '10px',
                                background: 'rgba(255,215,0,0.2)',
                                color: '#ffd700',
                                border: '1px solid rgba(255,215,0,0.4)',
                                borderRadius: '8px',
                                fontSize: '11px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            ⏱️ 3s Timer
                        </button>
                        <button
                            onClick={() => setFlashEnabled(!flashEnabled)}
                            style={{
                                flex: 1,
                                padding: '10px',
                                background: flashEnabled ? 'rgba(255,215,0,0.2)' : 'rgba(255,255,255,0.1)',
                                color: flashEnabled ? '#ffd700' : '#fff',
                                border: flashEnabled ? '1px solid rgba(255,215,0,0.4)' : '1px solid rgba(255,255,255,0.2)',
                                borderRadius: '8px',
                                fontSize: '11px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            ⚡ Flash
                        </button>
                    </div>
                </motion.div>
            )}

            {/* The SVG filter for effects */}
            <svg style={{ visibility: "hidden", position: "absolute" }}>
                <filter id="hostile-goo">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="10" />
                    <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10" />
                </filter>
            </svg>
        </motion.div>
    );
};

export default HostileCam;