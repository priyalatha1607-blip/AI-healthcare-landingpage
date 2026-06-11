import React from 'react'
import { Container, Grid } from '@mui/material'
import SectionHeader from '../common/SectionHeader'
import TestimonialCard from '../common/TestimonialCard'
import './Testimonials.css'

const Testimonials = React.memo(({ data }) => {
  return (
    <section id="testimonials" className="testimonials-section">
      <Container maxWidth="lg">
        <SectionHeader
          title="What Our Patients Say"
          subtitle="Real stories from real patients who have experienced our healthcare services."
        />
        <Grid container spacing={4

}>
          {data.map((testimonial, index) => (
            <Grid item xs={12} md={4} key={index}>
              <TestimonialCard testimonial={testimonial} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </section>
  )
})

export default Testimonials
