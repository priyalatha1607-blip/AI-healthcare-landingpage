import React from 'react'
import Card from './Card'
import { Box, Typography, Rating } from '@mui/material'
import './TestimonialCard.css'

const TestimonialCard = React.memo(({ testimonial }) => {
  return (
    <Card className="testimonial-card">
      <Box className="testimonial-stars">
        <Rating value={testimonial.rating} readOnly precision={0.5} size="small" />
      </Box>
      <Typography variant="body1" className="testimonial-review">
        "{testimonial.review}"
      </Typography>
      <Typography variant="subtitle2" className="testimonial-name">
        {testimonial.name}
      </Typography>
    </Card>
  )
})

export default TestimonialCard
