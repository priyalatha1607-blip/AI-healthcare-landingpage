import React from 'react'
import { Button as MuiButton } from '@mui/material'
import './Button.css'

const Button = React.memo(({ children, variant = 'contained', size = 'medium', onClick, className = '', disabled = false, type = 'button' }) => {
  return (
    <MuiButton
      type={type}
      variant={variant}
      size={size}
      onClick={onClick}
      disabled={disabled}
      className={`custom-button ${className}`}
    >
      {children}
    </MuiButton>
  )
})

export default Button
