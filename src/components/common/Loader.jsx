import React from 'react'
import { CircularProgress } from '@mui/material'
import './Loader.css'

const Loader = React.memo(() => {
  return (
    <div className="loader-overlay">
      <div className="loader-content">
        <CircularProgress size={60} thickness={4} sx={{ color: '#1B5E5C' }} />
        <span className="loader-text">Loading...</span>
      </div>
    </div>
  )
})

export default Loader
