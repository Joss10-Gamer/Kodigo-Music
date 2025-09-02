import { useEffect, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import albumsData from '../assets/mock/albums.json'
import { usePlayer } from '../context/PlayerContext'

function fmt(s){ const m=Math.floor(s/60), ss = (s%60).toString().padStart(2,'0'); return `${m}:${ss}` }

export default function Album(){
  const { id } = useParams()
  const { playTrack } = usePlayer()

  const album = useMemo(()=>albumsData.find(a=>a.id===id),[id])
  useEffect(()=>{ document.title = `Kodigo Music — ${album?.title || 'Álbum'}` },[album])

  if(!album){
    return <main className="container"><h1>Álbum no encontrado</h1></main>
  }

  return (
    <main className="container">
      <div className="card" style={{display:'flex',gap:16,alignItems:'center'}}>
        <div style={{width:120,height:120,background:'#1c1c25',borderRadius:12}} />
        <div>
          <div className="badge" style={{marginBottom:8}}>ÁLBUM</div>
          <h1 style={{margin:'4px 0'}}>{album.title}</h1>
          <small className="muted">{album.artist} • {album.tracks.length} canciones</small>
        </div>
      </div>

      <div className="card" style={{marginTop:16}}>
        {album.tracks.map((t,i)=>(
          <div key={t.id} style={{display:'grid',gridTemplateColumns:'auto 1fr auto',gap:12,alignItems:'center',padding:'.5rem 0',borderBottom:i<album.tracks.length-1?'1px solid #202029':'none'}}>
            <button className="btn ghost" onClick={()=>playTrack({...t, artist: album.artist, cover: album.cover}, album.tracks.map(x=>({...x, artist:album.artist, cover:album.cover})))}>▶️</button>
            <div>
              <div style={{fontWeight:600}}>{t.title}</div>
              <small className="muted">{album.artist}</small>
            </div>
            <small className="muted">{fmt(t.duration)}</small>
          </div>
        ))}
      </div>
    </main>
  )
}
