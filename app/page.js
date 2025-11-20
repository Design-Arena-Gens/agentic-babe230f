'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [currentLine, setCurrentLine] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showCharacter, setShowCharacter] = useState(true);
  const [mouthOpen, setMouthOpen] = useState(false);
  const [handUp, setHandUp] = useState(false);

  const lyrics = [
    { text: "Johny, Johny", speaker: "papa", duration: 2000 },
    { text: "Yes, Papa", speaker: "johny", duration: 2000 },
    { text: "Eating sugar?", speaker: "papa", duration: 2000 },
    { text: "No, Papa", speaker: "johny", duration: 2000, hiding: true },
    { text: "Telling lies?", speaker: "papa", duration: 2000 },
    { text: "No, Papa", speaker: "johny", duration: 2000, hiding: true },
    { text: "Open your mouth", speaker: "papa", duration: 2000 },
    { text: "Ha ha ha!", speaker: "johny", duration: 2000, laughing: true }
  ];

  useEffect(() => {
    if (!isPlaying) return;

    const line = lyrics[currentLine];

    // Peekaboo effect
    if (line.hiding) {
      setShowCharacter(false);
      setTimeout(() => setShowCharacter(true), 800);
    }

    // Hand gesture
    if (line.speaker === 'johny') {
      setHandUp(true);
      setTimeout(() => setHandUp(false), 1500);
    }

    // Mouth animation
    const mouthInterval = setInterval(() => {
      setMouthOpen(prev => !prev);
    }, 200);

    const timer = setTimeout(() => {
      clearInterval(mouthInterval);
      setMouthOpen(false);

      if (currentLine < lyrics.length - 1) {
        setCurrentLine(currentLine + 1);
      } else {
        setIsPlaying(false);
        setCurrentLine(0);
      }
    }, line.duration);

    return () => {
      clearTimeout(timer);
      clearInterval(mouthInterval);
    };
  }, [isPlaying, currentLine]);

  const startSong = () => {
    setIsPlaying(true);
    setCurrentLine(0);
  };

  const resetSong = () => {
    setIsPlaying(false);
    setCurrentLine(0);
    setShowCharacter(true);
    setMouthOpen(false);
    setHandUp(false);
  };

  const currentLyric = lyrics[currentLine];
  const isJohnySpeaking = currentLyric?.speaker === 'johny';

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Johny Johny Yes Papa</h1>

      <div className={styles.stage}>
        <div className={`${styles.character} ${showCharacter ? styles.visible : styles.hidden} ${currentLyric?.laughing ? styles.laughing : ''}`}>
          {/* Head */}
          <div className={styles.head}>
            {/* Eyes */}
            <div className={styles.eyes}>
              <div className={styles.eye}>
                <div className={styles.pupil}></div>
              </div>
              <div className={styles.eye}>
                <div className={styles.pupil}></div>
              </div>
            </div>

            {/* Nose */}
            <div className={styles.nose}></div>

            {/* Mouth */}
            <div className={`${styles.mouth} ${mouthOpen ? styles.open : ''} ${currentLyric?.laughing ? styles.laughing : ''}`}>
              {currentLyric?.laughing && '😄'}
            </div>
          </div>

          {/* Body */}
          <div className={styles.body}>
            {/* Arms */}
            <div className={`${styles.arm} ${styles.leftArm} ${handUp ? styles.waving : ''}`}></div>
            <div className={`${styles.arm} ${styles.rightArm} ${handUp ? styles.waving : ''}`}></div>

            {/* Torso */}
            <div className={styles.torso}></div>

            {/* Legs */}
            <div className={styles.legs}>
              <div className={styles.leg}></div>
              <div className={styles.leg}></div>
            </div>
          </div>
        </div>

        {/* Speech bubble */}
        {isPlaying && (
          <div className={`${styles.speechBubble} ${isJohnySpeaking ? styles.johnyBubble : styles.papaBubble}`}>
            <p className={styles.lyricText}>{currentLyric.text}</p>
            <span className={styles.speaker}>{currentLyric.speaker === 'johny' ? '(Johny)' : '(Papa)'}</span>
          </div>
        )}
      </div>

      <div className={styles.controls}>
        {!isPlaying ? (
          <button onClick={startSong} className={styles.button}>
            🎵 Start Song
          </button>
        ) : (
          <button onClick={resetSong} className={styles.button}>
            ⏹️ Stop
          </button>
        )}
      </div>
    </div>
  );
}
