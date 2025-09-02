export default function Card({ title, subtitle, tag, onClick }){
  return (
    <div className="card" onClick={onClick} role="button" tabIndex={0} style={{cursor:'pointer'}}>
      <div style={{background:'#1c1c25',borderRadius:12,aspectRatio:'1/1',marginBottom:10}}/>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8}}>
        <div>
          <div style={{fontWeight:700}}>{title}</div>
          <small className="muted">{subtitle}</small>
        </div>
        {tag && <span className="badge">{tag}</span>}
      </div>
    </div>
  )
}
