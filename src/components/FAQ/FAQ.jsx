import React, { useState, useRef } from 'react'
import { Container, Typography, Accordion, AccordionSummary, AccordionDetails, Box } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import SectionHeader from '../common/SectionHeader'
import './FAQ.css'

const FAQItem = ({ faq, expanded, onChange, index }) => {
  const contentRef = useRef(null)

  return (
    <Accordion
      expanded={expanded}
      onChange={onChange}
      className="faq-accordion"
      ref={contentRef}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon className="faq-icon" />}
        className="faq-summary"
      >
        <Typography variant="subtitle1" className="faq-question">
          {faq.question}
        </Typography>
      </AccordionSummary>
      <AccordionDetails className="faq-details">
        <Typography variant="body1" className="faq-answer">
          {faq.answer}
        </Typography>
      </AccordionDetails>
    </Accordion>
  )
}

const FAQ = React.memo(({ data }) => {
  const [expandedItem, setExpandedItem] = useState(null)

  const handleChange = (panel) => (event, isExpanded) => {
    setExpandedItem(isExpanded ? panel : null)
  }

  return (
    <section id="faq" className="faq-section">
      <Container maxWidth="md">
        <SectionHeader
          title="Frequently Asked Questions"
          subtitle="Find answers to the most common questions about our services."
        />
        <Box className="faq-list">
          {data.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              expanded={expandedItem === `panel-${index}`}
              onChange={handleChange(`panel-${index}`)}
              index={index}
            />
          ))}
        </Box>
      </Container>
    </section>
  )
})

export default FAQ
