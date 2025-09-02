import { useEffect } from 'react'

export default function Library(){
  useEffect(()=>{ document.title = 'Kodigo Music — Biblioteca' },[])

  const items = ['Tus Likes','Tus Playlists','Artistas seguidos','Álbumes guardados']
  return (
    <main className="container">
      <h1 style={{margin:'12px 0'}}>Tu biblioteca</h1>
      <p className="form-hint">Aquí verás el contenido que guardes o sigas.</p>
      <div className="cards" style={{marginTop:12}}>
        {items.map(s => (
          <div className="card" key={s}>
            <div style={{fontWeight:700,marginBottom:6}}>{s}</div>
            <small className="muted">Próximamente</small>
          </div>
        ))}
      </div>
    </main>
  )
}
