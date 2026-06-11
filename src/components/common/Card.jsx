import React from 'react'
import './Card.css'

const Card = React.memo(({ children, className = '', onClick }) => {
  return (
    <div className={`custom-card ${className}`} onClick={onClick}>
      {children}
    </div>
  )
})

export default Card
