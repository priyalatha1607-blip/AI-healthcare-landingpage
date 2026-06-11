import React from 'react'
import { Container, Typography, Grid, Box } from '@mui/material'
import { Healing, Devices, Verified, SupportAgent } from '@mui/icons-material'
import './About.css'

const features = [
  {
    icon: <Healing sx={{ fontSize: 32, color: '#1B5E5C' }} />,
    title: 'Expert Care',
    text: 'Access top healthcare specialists with decades of combined experience.',
  },
  {
    icon: <Devices sx={{ fontSize: 32, color: '#1B5E5C' }} />,
    title: 'Digital First',
    text: 'Seamless digital experience from booking to follow-up care.',
  },
  {
    icon: <Verified sx={{ fontSize: 32, color: '#1B5E5C' }} />,
    title: 'Verified Doctors',
    text: 'All doctors are vetted, licensed, and background-verified.',
  },
  {
    icon: <SupportAgent sx={{ fontSize: 32, color: '#1B5E5C' }} />,
    title: '24/7 Support',
    text: 'Round-the-clock support for all your healthcare needs.',
  },
]

const About = React.memo(({ data }) => {
  return (
    <section id="about" className="about-section">
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box className="about-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80"
                alt="Healthcare"
                className="about-image"
                loading="lazy"
              />
              <Box className="about-badge">
                <Typography variant="h4" className="about-badge-number">
                  15+
                </Typography>
                <Typography variant="body2" className="about-badge-text">
                  Years of Excellence
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h2" className="about-heading">
              {data.heading}
            </Typography>
            <Typography variant="body1" className="about-description">
              {data.description}
            </Typography>
            <Grid container spacing={3} className="about-features">
              {features.map((feature, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Box className="about-feature-item">
                    <Box className="about-feature-icon">{feature.icon}</Box>
                    <Box>
                      <Typography variant="subtitle2" className="about-feature-title">
                        {feature.title}
                      </Typography>
                      <Typography variant="caption" className="about-feature-text">
                        {feature.text}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </section>
  )
})

export default About
