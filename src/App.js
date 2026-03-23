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
import { Ghost, Chrome, Folder, Hash, Palette } from 'lucide-react';

function App() {
  // Window & Interaction States
  const [showWindow, setShowWindow] = useState(false);
  const [showStart, setShowStart] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [showHue, setShowHue] = useState(false);
  const [isPuked, setIsPuked] = useState(false); // Trash Puke State
  const [pukeOrigin, setPukeOrigin] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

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
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      position: 'relative', overflow: 'hidden', fontFamily: 'sans-serif'
    }}>

      {/* DESKTOP ICONS */}
      <div style={{
        position: 'absolute', top: '40px', left: '20px',
        display: 'flex', flexDirection: 'column', gap: '25px', zIndex: 10
      }}>
        <Icon
          name="Secrets.exe"
          icon={Ghost}
          isCatchable={true}
          onOpen={() => setShowWindow(true)}
        />
        <Icon
          name="Hue.exe"
          icon={Palette}
          isCatchable={true}
          onOpen={() => setShowHue(true)}
        />
        <Icon
          name="Calculator"
          icon={Hash}
          isCatchable={true}
          onOpen={() => setShowCalc(true)}
        />
        <Icon
          name="Internet"
          icon={Chrome}
          isCatchable={true}
          onOpen={() => alert("Server is currently on a coffee break.")}
        />
        <Icon
          name="Trash"
          icon={Folder}
          isCatchable={false}
          onOpen={triggerTrashPuke} // TRASH PUKES ON CLICK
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

      {/* REACT BITS STYLE PUKE OVERLAY */}
      {isPuked && (
        <PukeOverlay origin={pukeOrigin} onCleanup={() => setIsPuked(false)} />
      )}

      {/* SYSTEM UI */}
      <StartMenu isOpen={showStart} onClose={() => setShowStart(false)} />

      {showVolume && <VolumeSlider />}

      {/* STALKER ROBOT */}
      <Robot />

      <Taskbar
        onStartToggle={toggleStartMenu}
        onVolumeClick={toggleVolume}
      />
    </div>
  );
}

export default App;