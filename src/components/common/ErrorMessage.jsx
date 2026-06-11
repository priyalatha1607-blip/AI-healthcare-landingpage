import React from 'react'
import { Alert, AlertTitle } from '@mui/material'
import './ErrorMessage.css'

const ErrorMessage = React.memo(({ message }) => {
  return (
    <div className="error-wrapper">
      <Alert severity="error" variant="filled" className="error-alert">
        <AlertTitle>Error</AlertTitle>
        {message}
      </Alert>
    </div>
  )
})

export default ErrorMessage
