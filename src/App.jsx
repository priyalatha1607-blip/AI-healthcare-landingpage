import React, { Suspense, useEffect } from 'react'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { useApi } from './hooks/useApi'
import theme from './theme'
import Loader from './components/common/Loader'
import ErrorMessage from './components/common/ErrorMessage'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Statistics from './components/Statistics/Statistics'
import Services from './components/Services/Services'
import Doctors from './components/Doctors/Doctors'
import Testimonials from './components/Testimonials/Testimonials'
import FAQ from './components/FAQ/FAQ'
import Contact from './components/Contact/Contact'
import Newsletter from './components/Newsletter/Newsletter'
import Footer from './components/Footer/Footer'
import './index.css'
import './App.css'

function App() {
  const { state, getData } = useApi()

  useEffect(() => {
    getData()
  }, [getData])

  if (state.loading) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Loader />
      </ThemeProvider>
    )
  }

  if (state.error) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ErrorMessage message={state.error} />
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Suspense fallback={<Loader />}>
        <Header data={state.data.header} />
        <Hero data={state.data.hero} />
        <About data={state.data.about} />
        <Statistics data={state.data.stats} />
        <Services data={state.data.services} />
        <Doctors data={state.data.doctors} />
        <Testimonials data={state.data.testimonials} />
        <FAQ data={state.data.faq} />
        <Contact />
        <Newsletter />
        <Footer data={state.data.footer} />
      </Suspense>
    </ThemeProvider>
  )
}

export default App
