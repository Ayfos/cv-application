import { useState } from 'react'
import '../styles/Experience.css'
import Field from './Field'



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
        <h2>Experiencia laboral</h2>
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
            <div>
                <p>Empresa: {empresa}</p>
                <p>Puesto: {puesto}</p>
                <p>Responsabilidades: {responsabilidades}</p>
                <p>Fecha de inicio: {fechaInicio}</p>
                <p>Fecha de fin: {fechaFin}</p>
                <button type="button" onClick={() => setIsEditing(true)}>
                    Editar
                </button>
            </div>
        )}
    </div>
)
}

export default Experience