import React from 'react'
import { Container, Grid, Typography, Box } from '@mui/material'
import { Facebook, LinkedIn, Twitter, Instagram, Phone, Email, LocationOn } from '@mui/icons-material'
import './Footer.css'

const iconMap = {
  facebook: <Facebook />,
  linkedin: <LinkedIn />,
  twitter: <Twitter />,
  instagram: <Instagram />,
}

const Footer = React.memo(({ data }) => {
  if (!data) return null

  return (
    <footer className="footer-root">
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          <Grid item xs={12} md={4}>
            <Typography variant="h5" className="footer-brand">
              {data.companyName}
            </Typography>
            <Typography variant="body2" className="footer-description">
              {data.description}
            </Typography>
            <Box className="footer-socials">
              {Object.entries(data.socialLinks || {}).map(([key, url]) => (
                <a key={key} href={url} target="_blank" rel="noopener" className="footer-social-link">
                  {iconMap[key]}
                </a>
              ))}
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography variant="h6" className="footer-heading">
              Quick Links
            </Typography>
            <Box className="footer-links">
              {data.quickLinks.map((link, index) => (
                <a key={index} href={`#${link.toLowerCase()}`} className="footer-link">
                  {link}
                </a>
              ))}
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" className="footer-heading">
              Contact Us
            </Typography>
            <Box className="footer-contact-item">
              <Email className="footer-contact-icon" />
              <Typography variant="body2">{data.email}</Typography>
            </Box>
            <Box className="footer-contact-item">
              <Phone className="footer-contact-icon" />
              <Typography variant="body2">{data.phone}</Typography>
            </Box>
            <Box className="footer-contact-item">
              <LocationOn className="footer-contact-icon" />
              <Typography variant="body2">{data.address}</Typography>
            </Box>
          </Grid>
        </Grid>
        <Box className="footer-bottom">
          <Typography variant="body2" className="footer-copyright">
            © {new Date().getFullYear()} {data.companyName}. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </footer>
  )
})

export default Footer
