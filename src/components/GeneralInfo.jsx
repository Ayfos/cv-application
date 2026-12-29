import { useState } from 'react'
import '../styles/GeneralInfo.css'
import Field from './Field'


function GeneralInfo({ nombre, setNombre, email, setEmail, telefono, setTelefono }) {
    const [isEditing, setIsEditing] = useState(true)

    return (
        <div className="general-info">
            <h2>Información general</h2>
            {isEditing ? (
                <div>
                    <Field
                        label="Nombre"
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />
                    <Field
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Field
                        label="Teléfono"
                        type="tel"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                    />
                    <button onClick={() => setIsEditing(false)}>Enviar</button>
                </div>
            ) : (
                <div>
                    <p>Nombre: {nombre}</p>
                    <p>Email: {email}</p>
                    <p>Teléfono: {telefono}</p>
                    <button type="button" onClick={() => setIsEditing(true)}>Editar</button>
                </div>
            )}
        </div>
    )
}

export default GeneralInfo