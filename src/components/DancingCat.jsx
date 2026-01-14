import { useState } from 'react';
import catImage from '../assets/images/cat.svg';
import '../styles/animations.css';
import './DancingCat.css';

function DancingCat() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [danceStyle, setDanceStyle] = useState('dance');

  const danceStyles = [
    { name: 'dance', label: 'Dance' },
    { name: 'bounce', label: 'Bounce' },
    { name: 'wiggle', label: 'Wiggle' },
    { name: 'float', label: 'Float' },
  ];

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleAnimation();
    }
  };

  return (
    <div className="dancing-cat-container">
      <h1 className="title">Dancing Cat</h1>

      <div className="stage">
        {/* Music notes decoration */}
        {isPlaying && (
          <div className="music-notes">
            <span className="note note-1">&#9835;</span>
            <span className="note note-2">&#9833;</span>
            <span className="note note-3">&#9834;</span>
            <span className="note note-4">&#9835;</span>
          </div>
        )}

        {/* Dancing cat */}
        <div
          className={`cat-wrapper ${isPlaying ? 'playing' : 'paused'}`}
          style={{ animationName: isPlaying ? danceStyle : 'none' }}
          onClick={toggleAnimation}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={isPlaying ? 'Click to pause animation' : 'Click to play animation'}
        >
          <img
            src={catImage}
            alt="Dancing Cat"
            className="cat-image"
          />
        </div>

        {/* Shadow */}
        <div className={`cat-shadow ${isPlaying ? 'playing' : 'paused'}`}></div>
      </div>

      {/* Controls */}
      <div className="controls">
        <button
          onClick={toggleAnimation}
          className={`control-btn ${isPlaying ? 'playing' : 'paused'}`}
          aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
        >
          {isPlaying ? '⏸ Pause' : '▶ Play'}
        </button>
      </div>

      {/* Dance style selector */}
      <div className="style-selector">
        <p className="style-label">Dance Style:</p>
        <div className="style-buttons">
          {danceStyles.map((style) => (
            <button
              key={style.name}
              onClick={() => setDanceStyle(style.name)}
              className={`style-btn ${danceStyle === style.name ? 'active' : ''}`}
            >
              {style.label}
            </button>
          ))}
        </div>
      </div>

      <p className="hint">Click the cat or press the button to control!</p>
    </div>
  );
}

export default DancingCat;
