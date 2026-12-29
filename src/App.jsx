import { useState } from 'react'
import GeneralInfo from './components/GeneralInfo'
import Education from './components/Education'
import Experience from './components/Experience'
import CVPreview from './components/CVPreview'
import './styles/App.css'

function App() {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [telefono, setTelefono] = useState('')

  const [escuela, setEscuela] = useState('')
  const [titulo, setTitulo] = useState('')
  const [fecha, setFecha] = useState('')

  const [empresa, setEmpresa] = useState('')
  const [puesto, setPuesto] = useState('')
  const [responsabilidades, setResponsabilidades] = useState('')
  const [fechaInicio, setFechaInicio] = useState('')
  const [fechaFin, setFechaFin] = useState('')

  return (
    <div className="cv-app">
      <header className="cv-header">
        <h1>Currículum Vitae</h1>
        <p className="cv-subtitle">Editor de CV en tiempo real</p>
      </header>

      <div className="cv-layout">
        <main className="cv-editor">
          <GeneralInfo
            nombre={nombre}
            setNombre={setNombre}
            email={email}
            setEmail={setEmail}
            telefono={telefono}
            setTelefono={setTelefono}
          />
          <Education
            escuela={escuela}
            setEscuela={setEscuela}
            titulo={titulo}
            setTitulo={setTitulo}
            fecha={fecha}
            setFecha={setFecha}
          />
          <Experience
            empresa={empresa}
            setEmpresa={setEmpresa}
            puesto={puesto}
            setPuesto={setPuesto}
            responsabilidades={responsabilidades}
            setResponsabilidades={setResponsabilidades}
            fechaInicio={fechaInicio}
            setFechaInicio={setFechaInicio}
            fechaFin={fechaFin}
            setFechaFin={setFechaFin}
          />
        </main>

        <aside className="cv-preview">
          <CVPreview
            nombre={nombre}
            email={email}
            telefono={telefono}
            escuela={escuela}
            titulo={titulo}
            fecha={fecha}
            empresa={empresa}
            puesto={puesto}
            responsabilidades={responsabilidades}
            fechaInicio={fechaInicio}
            fechaFin={fechaFin}
          />
        </aside>
      </div>
    </div>
  )
}

export default App