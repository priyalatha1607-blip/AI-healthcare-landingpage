import React from 'react'
import './SectionHeader.css'

const SectionHeader = React.memo(({ title, subtitle }) => {
  return (
    <div className="section-header">
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <div className="section-divider" />
    </div>
  )
})

export default SectionHeader
