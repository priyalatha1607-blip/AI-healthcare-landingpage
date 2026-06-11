import React from 'react'
import { Container, Grid } from '@mui/material'
import SectionHeader from '../common/SectionHeader'
import ServiceCard from '../common/ServiceCard'
import './Services.css'

const Services = React.memo(({ data }) => {
  return (
    <section id="services" className="services-section">
      <Container maxWidth="lg">
        <SectionHeader
          title="Our Healthcare Services"
          subtitle="Comprehensive digital healthcare solutions designed to provide you with the best medical care experience."
        />
        <Grid container spacing={4}>
          {data.map((service, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <ServiceCard service={service} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </section>
  )
})

export default Services
