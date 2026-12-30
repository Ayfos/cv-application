import { useState } from 'react'
import '../styles/GeneralInfo.css'
import Field from './Field'

function GeneralInfo({ nombre, setNombre, email, setEmail, telefono, setTelefono }) {
    const [isEditing, setIsEditing] = useState(true)

    return (
        <div className="general-info">
            <div className="section-header">
                <h2>Información general</h2>
                {!isEditing && (
                    <button type="button" onClick={() => setIsEditing(true)}>
                        Editar
                    </button>
                )}
            </div>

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
                    <button type="button" onClick={() => setIsEditing(false)}>
                        Enviar
                    </button>
                </div>
            ) : (
                <div className="section-data">
                    <p><span className="data-label">Nombre:</span> {nombre}</p>
                    <p><span className="data-label">Email:</span> {email}</p>
                    <p><span className="data-label">Teléfono:</span> {telefono}</p>
                </div>
            )}
        </div>
    )
}

export default GeneralInfo