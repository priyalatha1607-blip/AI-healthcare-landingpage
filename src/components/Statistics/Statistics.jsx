import React, { useEffect, useRef, useState } from 'react'
import { Container, Grid, Box, Typography } from '@mui/material'
import SectionHeader from '../common/SectionHeader'
import './Statistics.css'

const useCountUp = (end, duration = 2000) => {
  const [count, setCount] = useState(0)
  const countRef = useRef(0)
  const frameRef = useRef(null)

  useEffect(() => {
    const startTime = performance.now()
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      countRef.current = Math.floor(easeOut * end)
      setCount(countRef.current)
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      }
    }
    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [end, duration])

  return count
}

const StatItem = ({ stat }) => {
  const numericValue = parseInt(stat.value.replace(/[^0-9]/g, ''), 10) || 0
  const count = useCountUp(numericValue)
  const suffix = stat.value.replace(/[0-9]/g, '')

  return (
    <Box className="stat-item">
      <Typography variant="h3" className="stat-value">
        {count.toLocaleString()}{suffix}
      </Typography>
      <Typography variant="body1" className="stat-label">
        {stat.label}
      </Typography>
    </Box>
  )
}

const Statistics = React.memo(({ data }) => {
  const sectionRef = useRef(null)

  return (
    <section id="statistics" className="statistics-section" ref={sectionRef}>
      <Container maxWidth="lg">
        <SectionHeader title="Our Impact in Numbers" subtitle="Measurable results that reflect our commitment to excellence in healthcare." />
        <Grid container spacing={4} justifyContent="center">
          {data.map((stat, index) => (
            <Grid item xs={6} md={3} key={index}>
              <StatItem stat={stat} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </section>
  )
})

export default Statistics
