import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─────────────────────────────────────────
   SVG ITEM SHAPES
───────────────────────────────────────── */
function FlatDoc({ color = '#fff', lineColor = '#ccc', w = 70, h = 90, lines = 5, label = '' }) {
  const fold = 16;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polygon points={`0,0 ${w - fold},0 ${w},${fold} ${w},${h} 0,${h}`} fill={color} stroke="#00000022" strokeWidth="1" />
      <polygon points={`${w - fold},0 ${w},${fold} ${w - fold},${fold}`} fill="#00000018" stroke="#00000022" strokeWidth="1" />
      {Array.from({ length: lines }).map((_, i) => (
        <line key={i} x1="8" y1={20 + i * 12} x2={w - 12} y2={20 + i * 12} stroke={lineColor} strokeWidth="1.5" strokeLinecap="round" />
      ))}
      {label && <text x="8" y="13" fontSize="7" fill="#33333399" fontFamily="monospace">{label}</text>}
    </svg>
  );
}

function CrumpledBall({ color = '#e8e8d0', size = 44 }) {
  const r = size / 2;
  const pts = useRef(
    Array.from({ length: 10 }).map((_, i) => {
      const angle = (i / 10) * Math.PI * 2;
      const radius = r + (Math.random() - 0.5) * r * 0.4;
      return `${r + Math.cos(angle) * radius},${r + Math.sin(angle) * radius}`;
    }).join(' ')
  ).current;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <polygon points={pts} fill={color} stroke="#bbb" strokeWidth="1" />
      <line x1={r * 0.5} y1={r * 0.6} x2={r * 1.4} y2={r * 1.2} stroke="#aaa" strokeWidth="0.8" />
      <line x1={r * 0.8} y1={r * 1.5} x2={r * 1.6} y2={r * 0.7} stroke="#aaa" strokeWidth="0.8" />
    </svg>
  );
}

function StickyNote({ color = '#fde68a', w = 58, h = 58, lines = 3 }) {
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <rect x="0" y="0" width={w} height={h} fill={color} rx="2" stroke="#00000015" strokeWidth="1" />
      {Array.from({ length: lines }).map((_, i) => (
        <line key={i} x1="8" y1={16 + i * 13} x2={w - 8} y2={16 + i * 13} stroke="#00000020" strokeWidth="1.2" />
      ))}
    </svg>
  );
}

function RuledPage({ w = 65, h = 85 }) {
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <rect x="0" y="0" width={w} height={h} fill="#f0f4ff" rx="1" stroke="#c8c8d8" strokeWidth="1" />
      <line x1="14" y1="0" x2="14" y2={h} stroke="#ffaaaacc" strokeWidth="1.5" />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1="17" y1={14 + i * 10} x2={w - 4} y2={14 + i * 10} stroke="#89b4fa55" strokeWidth="1" />
      ))}
    </svg>
  );
}

function FolderShape({ w = 80, h = 62, color = '#f8c97d' }) {
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <rect x="2" y="0" width={28} height={10} fill={color} rx="3" />
      <rect x="0" y="8" width={w} height={h - 8} fill={color} rx="2" stroke="#c9973e" strokeWidth="1" />
      <line x1="0" y1="18" x2={w} y2="18" stroke="#c9973e" strokeWidth="1" />
    </svg>
  );
}

function Envelope({ w = 72, h = 52 }) {
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <rect x="0" y="0" width={w} height={h} fill="#fff" rx="3" stroke="#ccc" strokeWidth="1" />
      <polyline points={`0,0 ${w / 2},${h * 0.55} ${w},0`} fill="none" stroke="#ddd" strokeWidth="1.2" />
      <line x1="0" y1={h} x2={w / 2} y2={h * 0.55} stroke="#ccc" strokeWidth="1" />
      <line x1={w} y1={h} x2={w / 2} y2={h * 0.55} stroke="#ccc" strokeWidth="1" />
    </svg>
  );
}

/* ─────────────────────
   ITEM FACTORIES
───────────────────── */
const DOC_COLORS  = ['#ffffff', '#fff8f0', '#f0fff4', '#f0f8ff', '#fff0f5', '#fffde8'];
const LINE_COLORS = ['#d1d5db', '#c7d2fe', '#bbf7d0', '#fed7aa', '#fca5a5'];
const LABELS      = ['report.docx', 'TODO.txt', 'budget.xlsx', 'notes.txt', 'README.md', 'final_v3.pdf', 'untitled', '????.exe', 'secret.zip', 'why.js'];
const STICKY_CLRS = ['#fde68a', '#86efac', '#93c5fd', '#f9a8d4', '#fdba74', '#d9f99d'];
const TYPES       = ['doc','doc','doc','doc','crumple','crumple','sticky','ruled','folder','envelope'];

function makeWave(count, origin) {
  return Array.from({ length: count }).map((_, i) => {
    const angle = Math.random() * Math.PI * 2;
    const dist  = window.innerWidth * (0.3 + Math.random() * 0.65);
    const type  = TYPES[Math.floor(Math.random() * TYPES.length)];
    return {
      id: `${Date.now()}-${i}`,
      type,
      ox: origin.x, oy: origin.y,
      tx: Math.cos(angle) * dist,
      ty: Math.sin(angle) * dist,
      upBurst:  Math.random() * 280 + 70,
      delay:    Math.random() * 0.2,
      duration: Math.random() * 1.8 + 1.6,
      rotation: (Math.random() - 0.5) * 720,
      docColor:    DOC_COLORS[Math.floor(Math.random()  * DOC_COLORS.length)],
      lineColor:   LINE_COLORS[Math.floor(Math.random() * LINE_COLORS.length)],
      label:       Math.random() > 0.45 ? LABELS[Math.floor(Math.random() * LABELS.length)] : '',
      docW: Math.random() * 20 + 55, docH: Math.random() * 25 + 70,
      lines: Math.floor(Math.random() * 4) + 3,
      crumpSize:   Math.random() * 28 + 28,
      crumpColor:  Math.random() > 0.3 ? '#e8e8d0' : '#d4efda',
      stickyColor: STICKY_CLRS[Math.floor(Math.random() * STICKY_CLRS.length)],
      stickyLines: Math.floor(Math.random() * 2) + 2,
    };
  });
}

function ItemShape({ item }) {
  switch (item.type) {
    case 'crumple':  return <CrumpledBall color={item.crumpColor}  size={item.crumpSize} />;
    case 'sticky':   return <StickyNote   color={item.stickyColor} lines={item.stickyLines} />;
    case 'ruled':    return <RuledPage />;
    case 'folder':   return <FolderShape />;
    case 'envelope': return <Envelope />;
    default: return (
      <FlatDoc color={item.docColor} lineColor={item.lineColor}
        w={item.docW} h={item.docH} lines={item.lines} label={item.label} />
    );
  }
}

/* ─────────────────────
   BUTTON COPY per generation
───────────────────── */
const BTN_LABELS = [
  { emoji: '🗑️', text: 'Empty Trash', emoji2: '🗑️' },
  { emoji: '🤔', text: 'Wait— try again?', emoji2: '🤔' },
  { emoji: '😅', text: 'Any second now...', emoji2: '😅' },
  { emoji: '😭', text: 'PLEASE. just work.', emoji2: '😭' },
  { emoji: '🤯', text: 'fine. FINE!', emoji2: '🤯' },
];

/* ─────────────────────
   MAIN OVERLAY
───────────────────── */
const MAX_GENERATIONS = 5; // on the 5th click → actually clean up with drama

const PukeOverlay = ({ onCleanup, origin = { x: window.innerWidth / 2, y: window.innerHeight / 2 } }) => {
  const [allItems, setAllItems]   = useState(() => makeWave(50, origin));
  const [generation, setGen]      = useState(0);
  const [isCollapsing, setCollapsing] = useState(false);

  const handleButton = useCallback(() => {
    const nextGen = generation + 1;

    if (nextGen >= MAX_GENERATIONS) {
      // DRAMATIC FINAL ACT — implode everything then clean up
      setCollapsing(true);
      setTimeout(() => onCleanup(), 1400);
      return;
    }

    // Double the items — spawn from a slightly random origin near the original
    const jitteredOrigin = {
      x: origin.x + (Math.random() - 0.5) * 80,
      y: origin.y + (Math.random() - 0.5) * 80,
    };
    const newWave = makeWave(50 * Math.pow(2, nextGen), jitteredOrigin);
    setAllItems(prev => [...prev, ...newWave]);
    setGen(nextGen);
  }, [generation, origin, onCleanup]);

  const btnLabel = BTN_LABELS[Math.min(generation, BTN_LABELS.length - 1)];

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 20000,
      background: isCollapsing ? 'rgba(255,255,255,0.95)' : 'rgba(5,5,20,0.62)',
      backdropFilter: 'blur(5px)',
      transition: 'background 0.6s ease',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>

      {/* ── ALL PAPER ITEMS ── */}
      <AnimatePresence>
        {!isCollapsing && (
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
            {allItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ x: item.ox, y: item.oy, scale: 0, rotate: 0, opacity: 1 }}
                animate={{
                  x: item.ox + item.tx,
                  y: [item.oy, item.oy - item.upBurst, item.oy + item.ty],
                  scale: [0, 1.15, 1],
                  rotate: item.rotation,
                  opacity: [1, 1, 0.92],
                }}
                exit={{ scale: 3, opacity: 0, transition: { duration: 0.5 } }}
                transition={{ duration: item.duration, ease: 'easeInOut', delay: item.delay }}
                style={{
                  position: 'absolute', top: 0, left: 0,
                  filter: 'drop-shadow(0 5px 14px rgba(0,0,0,0.45))',
                }}
              >
                <ItemShape item={item} />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* ── FLASH BURST ── */}
      <motion.div
        key={`flash-${generation}`}
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: [0, 4.5, 11], opacity: [1, 0.55, 0] }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          left: origin.x - 50, top: origin.y - 50,
          width: 100, height: 100, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(251,191,36,0.55) 50%, transparent 75%)',
          pointerEvents: 'none', zIndex: 20090,
        }}
      />

      {/* ── VIGNETTE ── */}
      {!isCollapsing && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at center, transparent 20%, rgba(3,3,18,0.84) 100%)',
            pointerEvents: 'none', zIndex: 20060,
          }}
        />
      )}

      {/* ── COLLAPSE TEXT ── */}
      {isCollapsing && (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={{
            zIndex: 20110, textAlign: 'center', fontFamily: 'sans-serif',
            color: '#111', fontWeight: 900, fontSize: '2rem',
            letterSpacing: '2px',
          }}
        >
          ok you win.<br />
          <span style={{ fontSize: '1rem', fontWeight: 400, opacity: 0.5 }}>
            actually emptying trash now...
          </span>
        </motion.div>
      )}

      {/* ── BUTTON ── */}
      {!isCollapsing && (
        <motion.button
          key={`btn-${generation}`}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: generation === 0 ? 2.0 : 0.4, duration: 0.55, type: 'spring', stiffness: 220 }}
          whileHover={{ scale: 1.07, boxShadow: '0 0 40px rgba(251,191,36,0.5)' }}
          whileTap={{ scale: 0.93 }}
          onClick={handleButton}
          style={{
            position: 'relative', zIndex: 20100,
            padding: '16px 40px',
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(22px)',
            WebkitBackdropFilter: 'blur(22px)',
            border: `1px solid ${generation >= 3 ? 'rgba(239,68,68,0.6)' : 'rgba(251,191,36,0.5)'}`,
            color: 'white',
            borderRadius: '18px',
            fontWeight: '700',
            fontSize: '0.95rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            boxShadow: '0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.12)',
            fontFamily: 'sans-serif',
            transition: 'border-color 0.3s',
          }}
        >
          {btnLabel.emoji}&nbsp; {btnLabel.text} &nbsp;{btnLabel.emoji2}
          {generation > 0 && (
            <div style={{ fontSize: '0.6rem', opacity: 0.5, letterSpacing: '1px', marginTop: '2px' }}>
              ({allItems.length} items. growing.)
            </div>
          )}
        </motion.button>
      )}
    </div>
  );
};

export default PukeOverlay;