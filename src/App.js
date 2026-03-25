import React, { useState, useCallback } from 'react';
import Icon from './Icon';
import Taskbar from './Taskbar';
import Window from './Window';
import StartMenu from './StartMenu';
import VolumeSlider from './VolumeSlider';
import Calculator from './Calculator';
import HueGame from './HueGame';
import PukeOverlay from './PukeOverlay';
import Robot from './Robot';
import HostileCam from './HostileCam';
import Gallery from './Gallery';
import DarkVeil from './DarkVeil';
import Login from './Login';
import NuisancePad from './NuisancePad';
import Internet from './Internet';
import Stopwatch from './Stopwatch';
import { Ghost, Chrome, Folder, Hash, Palette, Video, Image, FileText, Timer } from 'lucide-react';

function App() {
  // System States
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Window & Interaction States
  const [showWindow, setShowWindow] = useState(false);
  const [showStart, setShowStart] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [showHue, setShowHue] = useState(false);
  const [showCam, setShowCam] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showPad, setShowPad] = useState(false);
  const [showInternet, setShowInternet] = useState(false);
  const [showStopwatch, setShowStopwatch] = useState(false);
  const [hoveredIconName, setHoveredIconName] = useState(null);
  const [capturedImages, setCapturedImages] = useState([]);
  const [isPuked, setIsPuked] = useState(false); // Trash Puke State
  const [pukeOrigin, setPukeOrigin] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  // Gallery handlers
  const addImage = (imageData) => {
    setCapturedImages([...capturedImages, { id: Date.now(), ...imageData }]);
  };

  const deleteImage = (id) => {
    setCapturedImages(capturedImages.filter(img => img.id !== id));
  };

  const clearAll = () => {
    setCapturedImages([]);
  };

  // Handlers
  const toggleStartMenu = () => {
    setShowStart((prev) => !prev);
    if (!showStart) setShowVolume(false);
  };

  const toggleVolume = () => {
    setShowVolume((prev) => !prev);
    if (!showVolume) setShowStart(false);
  };

  const triggerTrashPuke = (e) => {
    if (e && e.clientX !== undefined) {
      setPukeOrigin({ x: e.clientX, y: e.clientY });
    } else {
      setPukeOrigin({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    }
    setIsPuked(true);
    // Add a little haptic vibration or sound effect here if you like!
  };

  return (
    <div style={{
      width: '100vw', height: '100vh',
      background: '#060010', // Dark fallback
      position: 'relative', overflow: 'hidden', fontFamily: 'sans-serif'
    }}>
      {/* DARKVEIL BACKGROUND */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        zIndex: 0,
        pointerEvents: 'none' 
      }}>
        <DarkVeil
          hueShift={5}
          noiseIntensity={0}
          scanlineIntensity={0}
          speed={1.3}
          scanlineFrequency={9}
          warpAmount={0.2}
          resolutionScale={1}
        />
      </div>

      {!isLoggedIn ? (
        <Login onLogin={() => setIsLoggedIn(true)} />
      ) : (
        <>
          {/* DESKTOP ICONS */}
      <div style={{
        position: 'absolute', top: '40px', left: '20px',
        display: 'flex', flexDirection: 'column', gap: '25px', zIndex: 10
      }}>
        <Icon
          name="Secrets.exe"
          icon={Ghost}
          color="#a855f7"
          isCatchable={true}
          onOpen={() => setShowWindow(true)}
          onHoverStart={setHoveredIconName} onHoverEnd={() => setHoveredIconName(null)}
        />
        <Icon
          name="Hue.exe"
          icon={Palette}
          color="#facc15"
          isCatchable={true}
          onOpen={() => setShowHue(true)}
          onHoverStart={setHoveredIconName} onHoverEnd={() => setHoveredIconName(null)}
        />
        <Icon
          name="Calculator"
          icon={Hash}
          color="#ef4444"
          isCatchable={true}
          onOpen={() => setShowCalc(true)}
          onHoverStart={setHoveredIconName} onHoverEnd={() => setHoveredIconName(null)}
        />
        <Icon
          name="Internet"
          icon={Chrome}
          color="#3b82f6"
          isCatchable={true}
          onOpen={() => setShowInternet(true)}
          onHoverStart={setHoveredIconName} onHoverEnd={() => setHoveredIconName(null)}
        />
        <Icon
          name="Trash"
          icon={Folder}
          color="#94a3b8"
          isCatchable={false}
          onOpen={triggerTrashPuke}
          onHoverStart={setHoveredIconName} onHoverEnd={() => setHoveredIconName(null)}
        />
        <Icon
          name="Camera"
          icon={Video}
          color="#22d3ee"
          isCatchable={true}
          onOpen={() => setShowCam(true)}
          onHoverStart={setHoveredIconName} onHoverEnd={() => setHoveredIconName(null)}
        />
        <Icon
          name="Gallery"
          icon={Image}
          color="#f472b6"
          isCatchable={true}
          onOpen={() => setShowGallery(true)}
          onHoverStart={setHoveredIconName} onHoverEnd={() => setHoveredIconName(null)}
        />
        <Icon
          name="NuisancePad"
          icon={FileText}
          color="#fbbf24"
          isCatchable={true}
          onOpen={() => setShowPad(true)}
          onHoverStart={setHoveredIconName} onHoverEnd={() => setHoveredIconName(null)}
        />
        <Icon
          name="Stopwatch"
          icon={Timer}
          color="#a855f7"
          isCatchable={true}
          onOpen={() => setShowStopwatch(true)}
          onHoverStart={setHoveredIconName} onHoverEnd={() => setHoveredIconName(null)}
        />
      </div>

      {/* WINDOW LAYERS */}
      {showWindow && (
        <Window
          title="Secrets.exe"
          content="The only secret is that you're clicking on a fake computer."
          onClose={() => setShowWindow(false)}
        />
      )}

      {showCalc && (
        <Calculator onClose={() => setShowCalc(false)} />
      )}

      {showHue && (
        <HueGame onClose={() => setShowHue(false)} />
      )}

      {showCam && (
        <HostileCam onClose={() => setShowCam(false)} onCaptureImage={addImage} />
      )}

      {showGallery && (
        <Gallery
          capturedImages={capturedImages}
          onDeleteImage={deleteImage}
          onClearAll={clearAll}
          onClose={() => setShowGallery(false)}
        />
      )}

      {showPad && (
        <NuisancePad onClose={() => setShowPad(false)} />
      )}

      {showInternet && (
        <Internet onClose={() => setShowInternet(false)} />
      )}

      {showStopwatch && (
        <Stopwatch onClose={() => setShowStopwatch(false)} />
      )}

      {/* REACT BITS STYLE PUKE OVERLAY */}
      {isPuked && (
        <PukeOverlay origin={pukeOrigin} onCleanup={() => setIsPuked(false)} />
      )}

      {/* SYSTEM UI */}
      <StartMenu isOpen={showStart} onClose={() => setShowStart(false)} />

      {showVolume && <VolumeSlider />}

      {/* STALKER ROBOT */}
      <Robot hoveredIconName={hoveredIconName} />

      <Taskbar
        onStartToggle={toggleStartMenu}
        onVolumeClick={toggleVolume}
        onHoverStart={setHoveredIconName}
        onHoverEnd={() => setHoveredIconName(null)}
      />
        </>
      )}
    </div>
  );
}

export default App;