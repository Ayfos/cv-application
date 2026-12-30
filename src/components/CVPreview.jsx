import '../styles/CVPreview.css'
import { formatDate } from '../utils/formatDate'


function CVPreview({
    nombre, email, telefono,
    escuela, titulo, fecha,
    empresa, puesto, responsabilidades, fechaInicio, fechaFin
}) {
    return (
        <article className="cv-paper">
            <header className="cv-paper-header">
                <h2 className={!nombre ? 'is-placeholder' : ''}>
                    {nombre || 'Tu nombre'}
                </h2>
                <p className="cv-paper-contact">
                    <span className={!email ? 'is-placeholder' : ''}>
                        {email || 'correo@ejemplo.com'}
                    </span>
                    {' · '}
                    <span className={!telefono ? 'is-placeholder' : ''}>
                        {telefono || 'Teléfono'}
                    </span>
                </p>
            </header>

            <section className="cv-paper-section">
                <h3>Formación académica</h3>
                <div className="cv-entry">
                    <div className="cv-entry-header">
                        <strong className={!titulo ? 'is-placeholder' : ''}>
                            {titulo || 'Título'}
                        </strong>
                        <span className={`cv-paper-date ${!fecha ? 'is-placeholder' : ''}`}>
                            {formatDate(fecha) || 'Fecha'}
                        </span>
                    </div>
                    <p className={!escuela ? 'is-placeholder' : ''}>
                        {escuela || 'Centro educativo'}
                    </p>
                </div>
            </section>

            <section className="cv-paper-section">
                <h3>Experiencia laboral</h3>
                <div className="cv-entry">
                    <div className="cv-entry-header">
                        <strong className={!puesto ? 'is-placeholder' : ''}>
                            {puesto || 'Puesto'}
                        </strong>
                        <span className="cv-paper-date">
                            {formatDate(fechaInicio) || 'Inicio'} — {formatDate(fechaFin) || 'Fin'}
                        </span>
                    </div>
                    <p className={`cv-company ${!empresa ? 'is-placeholder' : ''}`}>
                        {empresa || 'Empresa'}
                    </p>
                    <p className={!responsabilidades ? 'is-placeholder' : ''}>
                        {responsabilidades || 'Responsabilidades principales'}
                    </p>
                </div>
            </section>
        </article>
    )
}

export default CVPreview