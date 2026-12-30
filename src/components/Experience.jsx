import { useState } from 'react'
import '../styles/Experience.css'
import Field from './Field'
import { formatDate } from '../utils/formatDate'

function Experience({
    empresa, setEmpresa,
    puesto, setPuesto,
    responsabilidades, setResponsabilidades,
    fechaInicio, setFechaInicio,
    fechaFin, setFechaFin
}) {
    const [isEditing, setIsEditing] = useState(true)

    return (
        <div className="experience">
            <div className="section-header">
                <h2>Experiencia laboral</h2>
                {!isEditing && (
                    <button type="button" onClick={() => setIsEditing(true)}>
                        Editar
                    </button>
                )}
            </div>

            {isEditing ? (
                <div>
                    <Field
                        label="Empresa"
                        type="text"
                        value={empresa}
                        onChange={(e) => setEmpresa(e.target.value)}
                    />
                    <Field
                        label="Puesto"
                        type="text"
                        value={puesto}
                        onChange={(e) => setPuesto(e.target.value)}
                    />
                    <Field
                        label="Responsabilidades"
                        type="text"
                        value={responsabilidades}
                        onChange={(e) => setResponsabilidades(e.target.value)}
                    />
                    <Field
                        label="Fecha de inicio"
                        type="date"
                        value={fechaInicio}
                        onChange={(e) => setFechaInicio(e.target.value)}
                    />
                    <Field
                        label="Fecha de fin"
                        type="date"
                        value={fechaFin}
                        onChange={(e) => setFechaFin(e.target.value)}
                    />
                    <button type="button" onClick={() => setIsEditing(false)}>
                        Enviar
                    </button>
                </div>
            ) : (
                <div className="section-data">
                    <p><span className="data-label">Empresa:</span> {empresa}</p>
                    <p><span className="data-label">Puesto:</span> {puesto}</p>
                    <p><span className="data-label">Responsabilidades:</span> {responsabilidades}</p>
                    <p><span className="data-label">Fecha de inicio:</span> {formatDate(fechaInicio)}</p>
                    <p><span className="data-label">Fecha de fin:</span> {formatDate(fechaFin)}</p>
                </div>
            )}
        </div>
    )
}

export default Experience