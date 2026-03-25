import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Helpers ────────────────────────────────────────
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// ── Layout constants (px) ──────────────────────────
const ROBOT_W = 600;
const ROBOT_H = 860;
const CROP_BTM = 300;

// Head container dimensions
const HEAD_W = 240;
const HEAD_H = 300;
const HEAD_TOP = 60;
const HEAD_LEFT = (ROBOT_W - HEAD_W) / 2;
const NECK_CY = HEAD_TOP + HEAD_H + 10;

// ── CSS Filter styles ─────────────────────────────────
const STYLE_PANEL = { filter: 'drop-shadow(0px 6px 5px rgba(15, 23, 42, 0.5))' };
const STYLE_INSET = { filter: 'drop-shadow(0px 6px 4px rgba(2, 6, 23, 0.8))' };
const STYLE_GLOW = { filter: 'drop-shadow(0px 0px 8px #22d3ee)' };
const STYLE_CHEST = { filter: 'drop-shadow(0px 0px 18px #22d3ee)' };
const STYLE_ARMOR = { filter: 'drop-shadow(0px 12px 15px rgba(4, 11, 23, 0.4))' };

const ROBOT_PHRASES = [
  "Don't touch me.",
  "I explicitly asked for personal space.",
  "Are you attempting to pet me?",
  "I am not a touchscreen device.",
  "Please remove your cursor from my facial region.",
  "Do I look like a stuffed animal to you?"
];

const ICON_PHRASES = [
  "Oh look, you're going to click a thing. Fascinating.",
  "Working hard, or hardly working?",
  "Do you even know what that icon does?",
  "I've analyzed your workflow. It's inefficient.",
  "Go ahead. Click it. I dare you.",
  "Still procrastinating, I see."
];
// ── 3D Head Component ─────────────────────────────────
function WhiteBlueHead({ yaw, pitch }) {
  return (
    <svg width={HEAD_W} height={HEAD_H} viewBox={`0 0 ${HEAD_W} ${HEAD_H}`} style={{ pointerEvents: 'none' }}>
      <defs>
        {/* Glossy White/Blue Ceramic Gradients */}
        <linearGradient id="whiteArmor" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#f0f6ff" />
          <stop offset="85%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#93c5fd" />
        </linearGradient>

        <linearGradient id="whitePlateSide" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>

        {/* Dark inner machinery */}
        <linearGradient id="innerTech" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
      </defs>

      {/* ── BACKGROUND SKULL (Dark machinery showing through gaps) ── */}
      <path d="M 50,80 Q 120,0 190,80 L 210,180 Q 200,280 120,290 Q 40,280 30,180 Z" fill="url(#innerTech)" />

      {/* ── TOP CRANIUM PLATE ── */}
      <path d="M 40,90 Q 120,10 200,90 C 210,140 215,160 210,180 C 180,180 150,150 120,150 C 90,150 60,180 30,180 C 25,160 30,140 40,90 Z"
        fill="url(#whiteArmor)" stroke="#bfdbfe" strokeWidth="2" style={STYLE_PANEL} />

      {/* Cranium panel ridges */}
      <path d="M 80,40 Q 120,20 160,40" fill="none" stroke="#e0f2fe" strokeWidth="3" opacity="0.8" />
      <path d="M 90,55 Q 120,40 150,55" fill="none" stroke="#e0f2fe" strokeWidth="2" opacity="0.6" />

      {/* ── CHEEK & JAW PLATES ── */}
      {/* Left Cheek */}
      <path d="M 30,185 C 40,220 60,260 90,275 L 105,245 C 80,225 60,200 65,185 Z"
        fill="url(#whiteArmor)" stroke="#60a5fa" strokeWidth="1.5" style={STYLE_PANEL} />
      {/* Right Cheek */}
      <path d="M 210,185 C 200,220 180,260 150,275 L 135,245 C 160,225 180,200 175,185 Z"
        fill="url(#whiteArmor)" stroke="#60a5fa" strokeWidth="1.5" style={STYLE_PANEL} />

      {/* Center Chin/Jaw */}
      <path d="M 95,250 C 110,260 130,260 145,250 L 155,275 C 135,295 105,295 85,275 Z"
        fill="url(#whitePlateSide)" stroke="#60a5fa" strokeWidth="1.5" style={STYLE_PANEL} />

      {/* ── MOUTH VENT ── */}
      <polygon points="105,215 135,215 125,235 115,235" fill="#020617" style={STYLE_INSET} />
      <polygon points="108,220 132,220 126,230 114,230" fill="#38bdf8" style={STYLE_GLOW} opacity="0.8" />

      {/* ── MASSIVE GLOWING EYES ── */}
      {/* Huge dark sunken sockets to frame the glow */}
      <path d="M 35,130 L 105,145 L 120,110 L 45,100 Z" fill="#020617" style={STYLE_INSET} />
      <path d="M 205,130 L 135,145 L 120,110 L 195,100 Z" fill="#020617" style={STYLE_INSET} />

      {/* Actual brightly glowing optic lenses */}
      <g transform={`translate(${yaw * 0.15}, ${pitch * 0.15})`} style={STYLE_GLOW}>
        {/* Left Glowing Core */}
        <polygon points="40,125 100,138 110,115 45,105" fill="#bae6fd" />
        <polygon points="43,123 97,135 107,115 48,107" fill="#06b6d4" />
        <polygon points="48,120 92,130 102,115 52,110" fill="#ffffff" />

        {/* Right Glowing Core */}
        <polygon points="200,125 140,138 130,115 195,105" fill="#bae6fd" />
        <polygon points="197,123 143,135 133,115 192,107" fill="#06b6d4" />
        <polygon points="192,120 148,130 138,115 188,110" fill="#ffffff" />
      </g>
    </svg>
  );
}


// ── Main Component ──────────────────────────────────
export default function Robot({ hoveredIconName }) {
  const containerRef = useRef(null);
  const [yaw, setYaw] = useState(0);
  const [pitch, setPitch] = useState(0);
  const [speechText, setSpeechText] = useState(null);
  const currentZone = useRef('NONE');

  useEffect(() => {
    const onMove = (e) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();

      const pivotX = rect.left + ROBOT_W / 2;
      const pivotY = rect.top + NECK_CY;

      const dx = e.clientX - pivotX;
      const dy = e.clientY - pivotY;

      const yawDeg = clamp(dx * 0.08, -55, 55);
      const pitchDeg = clamp(dy * 0.05, -20, 30);

      setYaw(yawDeg);
      setPitch(pitchDeg);

      // PROXIMITY SPEECH LOGIC
      // If we are hovering over a specific icon, completely ignore proximity changes
      if (currentZone.current === 'SPECIFIC_ICON') return;
      
      const distToRobot = Math.hypot(dx, dy);
      let newZone = 'NONE';

      if (distToRobot < 250) {
        newZone = 'ROBOT';
      } else if (e.clientX < 150 && e.clientY < window.innerHeight - 100) {
        // Near desktop icons (left side, not on taskbar)
        newZone = 'ICONS';
      }

      if (newZone !== currentZone.current) {
        currentZone.current = newZone;
        if (newZone === 'ROBOT') {
          setSpeechText(ROBOT_PHRASES[Math.floor(Math.random() * ROBOT_PHRASES.length)]);
        } else if (newZone === 'ICONS') {
          setSpeechText(ICON_PHRASES[Math.floor(Math.random() * ICON_PHRASES.length)]);
        } else {
          setSpeechText(null);
        }
      }
    };

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    if (hoveredIconName) {
      const customPhrases = {
        "Secrets.exe": "Don't open that. It's completely useless.",
        "Hue.exe": "Ah yes, playing with colors. Very productive.",
        "Calculator": "Math is hard, isn't it? Let the computer do it.",
        "Internet": "You're going to search for something stupid, I just know it.",
        "Trash": "Everything you do belongs in there.",
        "Camera": "Please don't turn that on. I do not want to see you.",
        "Gallery": "Ah, a museum of your mistakes.",
        "NuisancePad": "Going to write a novel? I highly doubt it.",
        "Stopwatch": "Ah yes, measuring exactly how much time you waste.",
        "Power Management": "Your battery is dying. Just like my hope for humanity."
      };
      setSpeechText(customPhrases[hoveredIconName] || `Oh, you're looking at ${hoveredIconName}? How quaint.`);
      currentZone.current = 'SPECIFIC_ICON'; 
    } else {
      setSpeechText(null);
      currentZone.current = 'NONE';
    }
  }, [hoveredIconName]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed', bottom: -CROP_BTM, left: '50%', transform: 'translateX(-50%)',
        width: ROBOT_W, height: ROBOT_H, zIndex: 2, pointerEvents: 'none',
      }}
    >
      {/* ── SPEECH BUBBLE ── */}
      <AnimatePresence>
        {speechText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            style={{
              position: 'absolute', top: '-20px', left: '420px', width: '260px',
              padding: '16px 24px', background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(16px)', borderRadius: '24px 24px 24px 4px',
              border: '1px solid rgba(255,255,255,0.1)', color: 'white',
              fontFamily: "'Inter', sans-serif", fontSize: '15px', fontWeight: '500',
              lineHeight: '1.4', boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
              zIndex: 50
            }}
          >
            {speechText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 3D HEAD DIV ── */}
      <div style={{
        position: 'absolute', top: HEAD_TOP, left: HEAD_LEFT, width: HEAD_W, height: HEAD_H,
        transform: `perspective(900px) rotateY(${yaw}deg) rotateX(${-pitch}deg)`,
        transition: 'transform 80ms ease-out',
        transformStyle: 'preserve-3d', zIndex: 10,
        filter: 'drop-shadow(0px 30px 40px rgba(0,0,0,0.6))',
      }}>
        {/* Fake 3D back-of-head volume */}
        <div style={{
          position: 'absolute', inset: '10px 20px',
          background: 'linear-gradient(to right, #000 0%, #1e293b 20%, #1e293b 80%, #000 100%)',
          borderRadius: 80, transform: 'translateZ(-60px) scale(0.9)',
          boxShadow: 'inset 0 0 30px black'
        }} />

        <WhiteBlueHead yaw={yaw} pitch={pitch} />
      </div>

      {/* ── STATIC METALLIC BODY SVG (White/Blue Theme) ── */}
      <svg
        width={ROBOT_W} height={ROBOT_H} viewBox={`0 0 ${ROBOT_W} ${ROBOT_H}`}
        style={{ position: 'absolute', top: 0, left: 0, zIndex: 5 }}
      >
        <defs>
          <linearGradient id="armorWhite" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#f0f6ff" />
            <stop offset="70%" stopColor="#c5dcf5" />
            <stop offset="100%" stopColor="#7baae3" />
          </linearGradient>

          <radialGradient id="reactorCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#22d3ee" />
            <stop offset="70%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#082f49" />
          </radialGradient>
        </defs>

        {/* ── Neck ── */}
        <g transform={`translate(${ROBOT_W / 2}, ${NECK_CY - 40})`}>
          <rect x="-35" y="0" width="70" height="120" fill="#0f172a" />
          {[10, 35, 60, 85].map(y => (
            <rect key={y} x="-45" y={y} width="90" height="12" rx="4"
              fill="url(#armorWhite)" stroke="#60a5fa" strokeWidth="1" style={STYLE_ARMOR} />
          ))}
          <rect x="-25" y="0" width="10" height="120" fill="#1e293b" stroke="#334155" />
          <rect x="15" y="0" width="10" height="120" fill="#1e293b" stroke="#334155" />
        </g>

        {/* ── Huge Rounded Pauldrons (Shoulders) ── */}
        <path d="M 180,360 C 20,340 0,550 40,680 C 140,710 160,550 180,360 Z" fill="url(#armorWhite)" style={STYLE_ARMOR} />
        <path d="M 420,360 C 580,340 600,550 560,680 C 460,710 440,550 420,360 Z" fill="url(#armorWhite)" style={STYLE_ARMOR} />

        {/* ── Main Chest Plate (Massive white armor block) ── */}
        <path d="M 190,320 Q 300,280 410,320 L 490,560 Q 300,780 110,560 Z"
          fill="url(#armorWhite)" stroke="#bfdbfe" strokeWidth="3" style={STYLE_ARMOR} />

        {/* ── Chest Inner Cutouts (Showing dark machinery inside) ── */}
        <path d="M 230,350 Q 300,330 370,350 L 320,440 L 280,440 Z" fill="#0f172a" style={STYLE_INSET} />

        {/* ── Lower Abdominal Armor Plates ── */}
        <path d="M 140,580 Q 250,610 250,730 C 200,700 170,680 140,580 Z" fill="url(#armorWhite)" style={STYLE_ARMOR} />
        <path d="M 460,580 Q 350,610 350,730 C 400,700 430,680 460,580 Z" fill="url(#armorWhite)" style={STYLE_ARMOR} />
        <path d="M 270,730 Q 300,700 330,730 L 315,820 L 285,820 Z" fill="url(#armorWhite)" style={STYLE_ARMOR} />

        {/* ── Glowing Arc Reactor Housing ── */}
        <circle cx={ROBOT_W / 2} cy="530" r="85" fill="#0f172a" stroke="#1e3a8a" strokeWidth="4" style={STYLE_ARMOR} />
        <circle cx={ROBOT_W / 2} cy="530" r="70" fill="url(#armorWhite)" stroke="#bfdbfe" strokeWidth="2" />

        <circle cx={ROBOT_W / 2} cy="530" r="55" fill="url(#reactorCore)" style={STYLE_CHEST} />
        <circle cx={ROBOT_W / 2} cy="530" r="48" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
        <circle cx={ROBOT_W / 2} cy="530" r="22" fill="#ffffff" opacity="0.95" style={STYLE_CHEST} />

        {[0, 120, 240].map(deg => {
          const cx = ROBOT_W / 2; const cy = 530; const r1 = 60; const r2 = 90; const ang = deg * Math.PI / 180;
          return (
            <polygon key={deg}
              points={`
                ${cx + Math.cos(ang - 0.1) * r1},${cy + Math.sin(ang - 0.1) * r1} 
                ${cx + Math.cos(ang + 0.1) * r1},${cy + Math.sin(ang + 0.1) * r1} 
                ${cx + Math.cos(ang) * r2},${cy + Math.sin(ang) * r2}
              `}
              fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1" style={STYLE_ARMOR}
            />
          );
        })}

        {/* High-tech curved panel lines on chest */}
        <path d="M 200,530 C 180,530 140,500 120,550" fill="none" stroke="#93bceb" strokeWidth="4" />
        <path d="M 400,530 C 420,530 460,500 480,550" fill="none" stroke="#93bceb" strokeWidth="4" />
      </svg>
    </div>
  );
}