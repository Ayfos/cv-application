import '../styles/Field.css'


function Field({ label, type, value, onChange }) {
    return (
        <label className="field">
            <span>{label}</span>
            <input type={type} value={value} onChange={onChange} />
        </label>
    )
}

export default Field
