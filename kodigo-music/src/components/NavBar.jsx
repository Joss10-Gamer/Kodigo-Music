import { NavLink, Link } from 'react-router-dom'
import logo from '../assets/logo.svg'

export default function NavBar(){
  return (
    <nav className="nav">
      <div className="nav-inner container">
        <Link to="/" style={{display:'inline-flex',alignItems:'center',gap:8}}>
          <img src={logo} width={30} height={30} alt="Kodigo Music" />
          <strong>Kodigo Music</strong>
        </Link>
        <div style={{display:'flex',gap:16}}>
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/library">Biblioteca</NavLink>
          <NavLink to="/auth">Ingresar</NavLink>
        </div>
      </div>
    </nav>
  )
}
