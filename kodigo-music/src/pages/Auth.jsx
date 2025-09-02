import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

export default function Auth(){
  const { register, handleSubmit, formState: { errors } } = useForm()
  useEffect(()=>{ document.title = 'Kodigo Music — Ingresar' },[])

  function onSubmit(data){
    alert('Formulario válido. Datos de ejemplo: ' + JSON.stringify(data, null, 2))
  }

  return (
    <main className="container">
      <h1 style={{margin:'12px 0'}}>Crea tu cuenta o inicia sesión</h1>
      <form className="card form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label className="label">Correo electrónico</label>
        <input className="input" type="email" placeholder="tucorreo@ejemplo.com" 
          {...register('email', {
            required: 'El correo es obligatorio',
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Formato de correo inválido' }
          })}
        />
        {errors.email && <div className="error">{errors.email.message}</div>}
        <div className="form-hint">Usaremos este correo para tu cuenta.</div>

        <label className="label" style={{marginTop:10}}>Contraseña</label>
        <input className="input" type="password" placeholder="Mínimo 8 caracteres" 
          {...register('password', {
            required: 'La contraseña es obligatoria',
            minLength: { value: 8, message: 'Debe tener al menos 8 caracteres' }
          })}
        />
        {errors.password && <div className="error">{errors.password.message}</div>}

        <label className="label" style={{marginTop:10}}>Nombre a mostrar</label>
        <input className="input" placeholder="Opcional"
          {...register('displayName', {
            maxLength: { value: 30, message: 'Máximo 30 caracteres' }
          })}
        />
        {errors.displayName && <div className="error">{errors.displayName.message}</div>}

        <div style={{display:'flex',gap:8,marginTop:16,justifyContent:'flex-end'}}>
          <button type="button" className="btn ghost" onClick={()=>alert('Funcionalidad no implementada (recuperar contraseña)')}>¿Olvidaste tu contraseña?</button>
          <button className="btn" type="submit">Continuar</button>
        </div>
      </form>
    </main>
  )
}
