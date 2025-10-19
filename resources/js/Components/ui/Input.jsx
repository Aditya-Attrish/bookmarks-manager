import React from 'react'

function Input(
    { label = "",
    labelClassName = "form-label",
    inputClassName = "form-control",
    labelText = "", 
    type, 
    placeholder = "",
    value,
    onChange,
    error = ""
     }
) {
  return (
    <div className='mt-3'>
        <label htmlFor={label} className={labelClassName}> {labelText} </label>
        <input
            type={type}
            id={label}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={`${inputClassName} ${error && 'is-invalid'}`}
            required
            />
        {error && <p className="invalid-feedback">{error}</p>}
    </div>
  )
}

export default Input