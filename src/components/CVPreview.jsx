import '../styles/CVPreview.css'

function CVPreview({
    nombre, email, telefono,
    escuela, titulo, fecha,
    empresa, puesto, responsabilidades, fechaInicio, fechaFin
}) {
    return (
        <article className="cv-paper">
            <header className="cv-paper-header">
                <h2>{nombre || 'Tu nombre'}</h2>
                <p className="cv-paper-contact">
                    {email || 'correo@ejemplo.com'} · {telefono || 'Teléfono'}
                </p>
            </header>

            <section className="cv-paper-section">
                <h3>Formación académica</h3>
                <p><strong>{titulo || 'Título'}</strong></p>
                <p>{escuela || 'Centro educativo'}</p>
                <p className="cv-paper-date">{fecha || 'Fecha de graduación'}</p>
            </section>

            <section className="cv-paper-section">
                <h3>Experiencia laboral</h3>
                <p><strong>{puesto || 'Puesto'}</strong> — {empresa || 'Empresa'}</p>
                <p className="cv-paper-date">
                    {fechaInicio || 'Inicio'} — {fechaFin || 'Fin'}
                </p>
                <p>{responsabilidades || 'Responsabilidades principales'}</p>
            </section>
        </article>
    )
}

export default CVPreview