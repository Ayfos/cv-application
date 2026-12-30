import { useState } from 'react'
import '../styles/Education.css'
import Field from './Field'
import { formatDate } from '../utils/formatDate'

function Education({ escuela, setEscuela, titulo, setTitulo, fecha, setFecha }) {
    const [isEditing, setIsEditing] = useState(true)

    return (
        <div className="education">
            <div className="section-header">
                <h2>Formación académica</h2>
                {!isEditing && (
                    <button type="button" onClick={() => setIsEditing(true)}>
                        Editar
                    </button>
                )}
            </div>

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
                <div className="section-data">
                    <p><span className="data-label">Escuela:</span> {escuela}</p>
                    <p><span className="data-label">Título:</span> {titulo}</p>
                    <p><span className="data-label">Fecha:</span> {formatDate(fecha)}</p>
                </div>
            )}
        </div>
    )
}

export default Education