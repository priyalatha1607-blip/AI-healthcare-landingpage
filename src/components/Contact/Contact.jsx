import React, { useState, useRef } from 'react'
import { Container, Typography, Grid, Box, Alert, Radio, RadioGroup, FormControlLabel, FormControl, FormLabel, MenuItem } from '@mui/material'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import SectionHeader from '../common/SectionHeader'
import InputField from '../common/InputField'
import Button from '../common/Button'
import { submitContactForm } from '../../api/api.js'
import './Contact.css'

const contactSchema = Yup.object().shape({
  fullName: Yup.string().required('Full Name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  phone: Yup.string().required('Phone Number is required').matches(/^[+]?[\d\s\-()]{7,20}$/, 'Enter a valid phone number'),
  subject: Yup.string().required('Subject is required'),
  department: Yup.string().required('Department is required'),
  preferredContact: Yup.string().required('Preferred Contact Method is required'),
  message: Yup.string().required('Message is required'),
})

const Contact = React.memo(() => {
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef(null)

  return (
    <section id="contact" className="contact-section">
      <Container maxWidth="md">
        <SectionHeader
          title="Get In Touch"
          subtitle="Have a question or need assistance? Fill out the form below and our team will get back to you shortly."
        />
        <Box className="contact-form-wrapper" ref={formRef}>
          {submitted && (
            <Alert severity="success" className="contact-success" onClose={() => setSubmitted(false)}>
              Thank you for reaching out! We will get back to you shortly.
            </Alert>
          )}
          <Formik
            initialValues={{
              fullName: '',
              email: '',
              phone: '',
              subject: '',
              department: '',
              preferredContact: 'Email',
              message: '',
            }}
            validationSchema={contactSchema}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              await submitContactForm(values)
              setSubmitted(true)
              resetForm()
              setSubmitting(false)
            }}
          >
            {({ values, handleChange, handleBlur, handleSubmit, errors, touched, isSubmitting }) => (
              <Form onSubmit={handleSubmit} className="contact-form">
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <InputField
                      name="fullName"
                      label="Full Name"
                      required
                      value={values.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.fullName && Boolean(errors.fullName)}
                      helperText={touched.fullName && errors.fullName}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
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
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <InputField
                      name="phone"
                      label="Phone Number"
                      required
                      value={values.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.phone && Boolean(errors.phone)}
                      helperText={touched.phone && errors.phone}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <InputField
                      name="subject"
                      label="Subject"
                      required
                      value={values.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.subject && Boolean(errors.subject)}
                      helperText={touched.subject && errors.subject}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <InputField
                      name="department"
                      label="Department"
                      required
                      select
                      value={values.department}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.department && Boolean(errors.department)}
                      helperText={touched.department && errors.department}
                    >
                      <MenuItem value="">Select Department</MenuItem>
                      <MenuItem value="General Inquiry">General Inquiry</MenuItem>
                      <MenuItem value="Appointment Booking">Appointment Booking</MenuItem>
                      <MenuItem value="Telemedicine Support">Telemedicine Support</MenuItem>
                      <MenuItem value="Billing & Payments">Billing & Payments</MenuItem>
                      <MenuItem value="Technical Support">Technical Support</MenuItem>
                    </InputField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth className="contact-radio-group">
                      <FormLabel className="contact-radio-label">Preferred Contact Method</FormLabel>
                      <RadioGroup
                        row
                        name="preferredContact"
                        value={values.preferredContact}
                        onChange={handleChange}
                      >
                        <FormControlLabel value="Email" control={<Radio className="contact-radio" />} label="Email" />
                        <FormControlLabel value="Phone" control={<Radio className="contact-radio" />} label="Phone" />
                      </RadioGroup>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <InputField
                      name="message"
                      label="Message"
                      required
                      multiline
                      rows={5}
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.message && Boolean(errors.message)}
                      helperText={touched.message && errors.message}
                    />
                  </Grid>
                  <Grid item xs={12} className="contact-submit">
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting...' : 'Send Message'}
                    </Button>
                  </Grid>
                </Grid>
              </Form>
            )}
          </Formik>
        </Box>
      </Container>
    </section>
  )
})

export default Contact
