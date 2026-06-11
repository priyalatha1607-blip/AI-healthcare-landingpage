import React from 'react'
import { TextField } from '@mui/material'
import './InputField.css'

const InputField = React.memo(({ name, label, type = 'text', value, onChange, onBlur, error, helperText, multiline = false, rows = 1, select = false, children, inputRef, className, ...props }) => {
  return (
    <TextField
      name={name}
      label={label}
      type={type}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      error={Boolean(error)}
      helperText={helperText}
      multiline={multiline}
      rows={rows}
      select={select}
      inputRef={inputRef}
      fullWidth
      variant="outlined"
      className={`custom-input-field ${className || ''}`}
      {...props}
    >
      {select && children}
    </TextField>
  )
})

export default InputField
