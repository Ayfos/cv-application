import { useState } from 'react'
import '../styles/Education.css'
import Field from './Field'

function Education({ escuela, setEscuela, titulo, setTitulo, fecha, setFecha }) {
    const [isEditing, setIsEditing] = useState(true)

    return (
        <div className="education">
            <h2>Formación académica</h2>
            {isEditing ? (
                <div>
                    <Field
                        label="Escuela"
                        type="text"
                        value={escuela}
                        onChange={(e) => setEscuela(e.target.value)}
                    />
                    <Field
                        label="Título"
                        type="text"
                        value={titulo}
                        onChange={(e) => setTitulo(e.target.value)}
                    />
                    <Field
                        label="Fecha de graduación"
                        type="date"
                        value={fecha}
                        onChange={(e) => setFecha(e.target.value)}
                    />
                    <button type="button" onClick={() => setIsEditing(false)}>
                        Enviar
                    </button>
                </div>
            ) : (
                <div>
                    <p>Escuela: {escuela}</p>
                    <p>Título: {titulo}</p>
                    <p>Fecha de graduación: {fecha}</p>
                    <button type="button" onClick={() => setIsEditing(true)}>
                        Editar
                    </button>
                </div>
            )}
        </div>
    )
}

export default Education