import React, { useState, useRef } from 'react'
import { Container, Typography, Box, Alert } from '@mui/material'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import InputField from '../common/InputField'
import Button from '../common/Button'
import { subscribeNewsletter } from '../../api/api.js'
import './Newsletter.css'

const newsletterSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email address').required('Email is required'),
})

const Newsletter = React.memo(() => {
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef(null)

  return (
    <section className="newsletter-section">
      <Container maxWidth="md">
        <Box className="newsletter-wrapper">
          <Typography variant="h3" className="newsletter-title">
            Subscribe to Our Newsletter
          </Typography>
          <Typography variant="body1" className="newsletter-subtitle">
            Stay updated with the latest healthcare news, tips, and exclusive offers.
          </Typography>
          {submitted && (
            <Alert severity="success" className="newsletter-success" onClose={() => setSubmitted(false)}>
              Thank you for subscribing!
            </Alert>
          )}
          <Formik
            initialValues={{ email: '' }}
            validationSchema={newsletterSchema}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              await subscribeNewsletter(values.email)
              setSubmitted(true)
              resetForm()
              setSubmitting(false)
            }}
          >
            {({ values, handleChange, handleBlur, handleSubmit, errors, touched, isSubmitting }) => (
              <Form onSubmit={handleSubmit} className="newsletter-form" ref={formRef}>
                <Box className="newsletter-input-group">
                  <InputField
                    name="email"
                    label="Email Address"
                    type="email"
                    required
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.email && Boolean(errors.email)}
                    helperText={touched.email && errors.email}
                    className="newsletter-input"
                  />
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                  </Button>
                </Box>
              </Form>
            )}
          </Formik>
        </Box>
      </Container>
    </section>
  )
})

export default Newsletter
