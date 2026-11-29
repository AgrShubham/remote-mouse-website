import React, { useState } from 'react';
import { LiveSimulator } from './LiveSimulator';

export const HeroTheater: React.FC = () => {
  const [mode, setMode] = useState<'simulator' | 'video'>('video');

  return (
    <div id="theater" className="theater-container obsidian-surface">
      <div className="theater-toolbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img
            src="/app-icon.png"
            alt=""
            style={{ width: 20, height: 20, borderRadius: 5 }}
          />
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#f8fafc' }}>
            Remote Trackpad Pro
          </span>
          <span className="mono" style={{ fontSize: '0.72rem', color: '#2dd4bf' }}>
            ● 120Hz UDP
          </span>
        </div>

        <div className="theater-mode-switch" role="group" aria-label="Theater view mode">
          <button
            type="button"
            className={`theater-mode-btn ${mode === 'video' ? 'active' : ''}`}
            onClick={() => setMode('video')}
          >
            ▶ Demo Video
          </button>
          <button
            type="button"
            className={`theater-mode-btn ${mode === 'simulator' ? 'active' : ''}`}
            onClick={() => setMode('simulator')}
          >
            Live Simulator
          </button>
        </div>
      </div>

      {mode === 'video' ? (
        <div style={{ position: 'relative', background: '#050608' }}>
          <video
            src="/hero-demo.webm"
            controls
            autoPlay
            loop
            muted
            playsInline
            style={{ width: '100%', display: 'block', maxHeight: '520px', objectFit: 'cover' }}
          />
        </div>
      ) : (
        <LiveSimulator />
      )}
    </div>
  );
};

