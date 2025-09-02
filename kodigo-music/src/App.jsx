import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import PlayerBar from './components/PlayerBar'
import Home from './pages/Home'
import Library from './pages/Library'
import Album from './pages/Album'
import Auth from './pages/Auth'
import { PlayerProvider } from './context/PlayerContext'

export default function App(){
  return (
    <PlayerProvider>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/library" element={<Library />} />
        <Route path="/album/:id" element={<Album />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
      <PlayerBar />
    </PlayerProvider>
  )
}
