import React, { useState } from 'react';
import data from '../data/valorant.json';
import './ValorantSection.css';

const agentImages = {
  phoenix: 'https://media.valorant-api.com/agents/eb93336a-449b-9c1b-0a54-a891f7921d69/fullportrait.png',
  clove: 'https://media.valorant-api.com/agents/1dbf2edd-4729-0984-3115-daa5eed44993/fullportrait.png',
};

const clips = [
  {
    id: 'CL1',
    title: 'Clove Trend',
    description: 'Me matan a mí :(',
    src: 'clips/cl1.mp4',
  },
  {
    id: 'CL2',
    title: 'Suertudaa',
    description: 'La maldita suerte???',
    src: 'clips/cl2.mp4',
  },
  {
    id: 'CL3',
    title: 'Troleada épica',
    description: 'Report jeje',
    src: 'clips/cl3.mp4',
  },
];

function PlayerCard({ player }) {
  return (
    <article className="duo-player">
      <div className="duo-agent-art">
        <img
          src={agentImages[player.agentId]}
          alt={`Agente ${player.mainAgent}`}
          loading="lazy"
        />
      </div>

      <div className="duo-player-body">
        <h3>{player.name}</h3>
        <p className="duo-riot-id">{player.riotId}</p>

        <div className="duo-details">
          <div>
            <span>PEAK RANK</span>
            <strong>{player.peakRank}</strong>
          </div>

          <div>
            <span>MAIN AGENT</span>
            <strong>{player.mainAgent}</strong>
          </div>
        </div>

        <a
          href={player.trackerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="duo-tracker"
        >
          Ver Tracker ↗
        </a>
      </div>
    </article>
  );
}

function ClipCard({ clip, onPlay }) {
  return (
    <article className="valorant-clip-card">
      <div className="valorant-clip-preview">
        <video
          src={`${import.meta.env.BASE_URL}${clip.src}`}
          muted
          playsInline
          preload="metadata"
          onMouseEnter={(e) => {
            e.currentTarget.play().catch(() => {});
          }}
          onMouseLeave={(e) => {
            e.currentTarget.pause();
            e.currentTarget.currentTime = 0;
          }}
        />

        <button
          className="valorant-clip-play"
          onClick={() => onPlay(clip)}
          aria-label={`Reproducir ${clip.title}`}
        >
          <span>▶</span>
        </button>

        <span className="valorant-clip-number">{clip.id}</span>
      </div>

      <div className="valorant-clip-info">
        <div>
          <h3>{clip.title}</h3>
          <p>{clip.description}</p>
        </div>

        <button
          className="valorant-clip-button"
          onClick={() => onPlay(clip)}
        >
          Ver clip <span>↗</span>
        </button>
      </div>
    </article>
  );
}

export default function ValorantSection() {
  const [activeClip, setActiveClip] = useState(null);

  return (
    <section
      className="valorant-duo"
      id="nuestro-duo"
      aria-labelledby="duo-title"
    >
      <div className="duo-heading">
        <p className="duo-kicker">04 · MIGUEL × MARI · VALORANT</p>
        <h2 id="duo-title">
          Nuestro Duo <span aria-hidden="true">♥</span>
        </h2>
        <p>La real bajada de rango.</p>
      </div>

      <div className="duo-grid">
        {data.players.map(player => (
          <PlayerCard key={player.riotId} player={player} />
        ))}
      </div>

      <p className="duo-footer">
        Mis partidas favoritas siempre son contigo. ♡
      </p>

      {/* GALERÍA DE CLIPS */}
      <div className="valorant-clips-section">
        <div className="valorant-clips-heading">
          <p>Crazy clips</p>
          <h3>Nuestros clips</h3>
          <span>Te pasas bien de W.</span>
        </div>

        <div className="valorant-clips-grid">
          {clips.map(clip => (
            <ClipCard
              key={clip.id}
              clip={clip}
              onPlay={setActiveClip}
            />
          ))}
        </div>
      </div>

      {/* REPRODUCTOR AMPLIADO */}
      {activeClip && (
        <div
          className="valorant-video-modal"
          onClick={() => setActiveClip(null)}
        >
          <div
            className="valorant-video-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="valorant-video-header">
              <div>
                <span>VALORANT · NUESTROS CLIPS</span>
                <h3>{activeClip.title}</h3>
              </div>

              <button
                className="valorant-video-close"
                onClick={() => setActiveClip(null)}
                aria-label="Cerrar reproductor"
              >
                ×
              </button>
            </div>

            <video
              key={activeClip.id}
              src={`${import.meta.env.BASE_URL}${activeClip.src}`}
              controls
              autoPlay
              playsInline
            />
          </div>
        </div>
      )}
    </section>
  );
}