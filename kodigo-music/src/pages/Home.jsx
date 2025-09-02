import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import albumsData from '../assets/mock/albums.json'

export default function Home(){
  const navigate = useNavigate()
  const [q, setQ] = useState('')

  const albums = useMemo(()=>albumsData.filter(a=>{
    const s = (a.title + ' ' + a.artist + ' ' + a.tag).toLowerCase()
    return s.includes(q.toLowerCase())
  }),[q])

  useEffect(()=>{ document.title = 'Kodigo Music — Inicio' },[])

  return (
    <main className="container">
      <section className="grid grid-hero" style={{marginTop:16}}>
        <div>
          <h1 style={{fontSize:36,margin:'8px 0'}}>Tu música, a tu manera 🎧</h1>
          <p style={{color:'#c6c6cf',maxWidth:680}}>
            Explora playlists, álbumes y artistas inspirados en plataformas líderes como Spotify, Deezer y Apple Music.
            Una experiencia simple, moderna y totalmente responsive.
          </p>
          <div className="searchbar" style={{marginTop:16}}>
            <input className="input" placeholder="Buscar álbum o artista..." value={q} onChange={e=>setQ(e.target.value)} />
          </div>
        </div>
        <div className="card">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <strong>Recomendado</strong>
            <span className="badge">Lo-Fi</span>
          </div>
          <p className="form-hint">Un mix con base en lo que te gusta.</p>
          <div className="cards">
            {albums.slice(0,4).map(a=>(
              <Card key={a.id} title={a.title} subtitle={a.artist} tag={a.tag} onClick={()=>navigate('/album/'+a.id)} />
            ))}
          </div>
        </div>
      </section>

      <section style={{marginTop:24}}>
        <h2 className="section-title">Álbumes</h2>
        <div className="cards">
          {albums.map(a => (
            <Card key={a.id} title={a.title} subtitle={a.artist} tag={a.tag} onClick={()=>navigate('/album/'+a.id)} />
          ))}
        </div>
      </section>
    </main>
  )
}
