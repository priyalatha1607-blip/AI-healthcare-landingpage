import React from 'react'
import { Container, Grid } from '@mui/material'
import SectionHeader from '../common/SectionHeader'
import DoctorCard from '../common/DoctorCard'
import './Doctors.css'

const Doctors = React.memo(({ data }) => {
  return (
    <section id="doctors" className="doctors-section">
      <Container maxWidth="lg">
        <SectionHeader
          title="Our Featured Doctors"
          subtitle="Meet our team of highly qualified and experienced healthcare professionals."
        />
        <Grid container spacing={4}>
          {data.map((doctor, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <DoctorCard doctor={doctor} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </section>
  )
})

export default Doctors
