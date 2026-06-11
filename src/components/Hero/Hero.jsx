import React, { useRef } from 'react'
import { Box, Container, Typography, Grid } from '@mui/material'
import Button from '../common/Button'
import './Hero.css'

const Hero = React.memo(({ data }) => {
  const heroRef = useRef(null)

  return (
    <section id="hero" className="hero-section" ref={heroRef}>
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6} className="hero-text">
            <Typography variant="overline" className="hero-overline">
              Welcome to
            </Typography>
            <Typography variant="h1" className="hero-title">
              {data.title}
            </Typography>
            <Typography variant="subtitle1" className="hero-subtitle">
              {data.subtitle}
            </Typography>
            <Box className="hero-actions">
              <Button onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}>
                {data.buttonText}
              </Button>
            </Box>
          </Grid>
          <Grid item xs={12} md={6} className="hero-image-wrapper">
            <Box className="hero-image-container">
              <img src={data.image} alt="AI Healthcare" className="hero-image" loading="eager" />
              <Box className="hero-floating-card card-1">
                <Typography variant="body2" fontWeight={600} color="#1B5E5C">
                  98%
                </Typography>
                <Typography variant="caption" color="#4A5568">
                  Patient Satisfaction
                </Typography>
              </Box>
              <Box className="hero-floating-card card-2">
                <Typography variant="body2" fontWeight={600} color="#1B5E5C">
                  24/7
                </Typography>
                <Typography variant="caption" color="#4A5568">
                  Support Available
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </section>
  )
})

export default Hero
