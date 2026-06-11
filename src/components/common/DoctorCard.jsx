import React from 'react'
import Card from './Card'
import { Box, Typography, Chip } from '@mui/material'
import './DoctorCard.css'

const getHighResImageUrl = (url) => {
  if (!url) return url
  // For randomuser.me portraits, request highest resolution (2000px)
  if (url.includes('randomuser.me/api/portraits/')) {
    const separator = url.includes('?') ? '&' : '?'
    return url + separator + 'width=2000'
  }
  return url
}

const DoctorCard = React.memo(({ doctor }) => {
  const isAvailable = doctor.availability === 'Available'
  const enhancedImage = getHighResImageUrl(doctor.image)
  return (
    <Card className="doctor-card">
      <Box className="doctor-image-wrapper">
        <img src={enhancedImage} alt={doctor.name} className="doctor-image" loading="lazy" />
        <Chip
          label={doctor.availability}
          size="small"
          className={`doctor-status ${isAvailable ? 'status-available' : 'status-busy'}`}
        />
      </Box>
      <Box className="doctor-info">
        <Typography variant="h6" className="doctor-name">
          {doctor.name}
        </Typography>
        <Typography variant="body2" className="doctor-specialization">
          {doctor.specialization}
        </Typography>
        <Typography variant="caption" className="doctor-experience">
          {doctor.experience} Experience
        </Typography>
      </Box>
    </Card>
  )
})

export default DoctorCard
