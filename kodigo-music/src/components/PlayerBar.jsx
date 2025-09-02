import { usePlayer } from '../context/PlayerContext'

export default function PlayerBar(){
  const { current, isPlaying, toggle, next, prev } = usePlayer()
  return (
    <footer className="footer-player">
      <div className="meta">
        <div style={{width:38,height:38,background:'#1c1c25',borderRadius:8}} />
        <div>
          <div className="title">{current ? current.title : 'Nada reproduciéndose'}</div>
          <small className="muted">{current ? (current.artist || 'Artista desconocido') : 'Selecciona una canción'}</small>
        </div>
      </div>
      <div className="controls">
        <button className="btn ghost" onClick={prev} title="Anterior">⏮</button>
        <button className="btn" onClick={toggle} title="Play/Pause">{isPlaying ? '⏸ Pausa' : '▶️ Reproducir'}</button>
        <button className="btn ghost" onClick={next} title="Siguiente">⏭</button>
      </div>
      <input className="slider" type="range" min="0" max="100" defaultValue="20" aria-label="Volumen" />
    </footer>
  )
}
