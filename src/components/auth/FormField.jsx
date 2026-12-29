import { useId } from 'react'

// Një fushë e formës: etiketa + input + mesazhi i gabimit
function FormField({ label, type = 'text', value, onChange, error, autoComplete, placeholder }) {
  const id = useId()

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`border rounded-md px-3 py-2.5 ${error ? 'border-danger' : 'border-border'}`}
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-danger">{error}</p>
      )}
    </div>
  )
}

export default FormField
