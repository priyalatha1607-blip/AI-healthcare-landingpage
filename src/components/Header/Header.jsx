import React, { useState, useRef, useEffect } from 'react'
import { AppBar, Toolbar, Box, Container, IconButton, Menu, MenuItem } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import Button from '../common/Button'
import './Header.css'

const Header = React.memo(({ data }) => {
  const [anchorEl, setAnchorEl] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const scrollToSection = (path) => {
    if (path === '/' || path === '#hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (path.startsWith('#')) {
      const element = document.querySelector(path)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
    handleMenuClose()
  }

  if (!data) return null

  return (
    <AppBar position="sticky" color="transparent" className={`header-root ${scrolled ? 'header-scrolled' : ''}`} elevation={scrolled ? 4 : 0}>
      <Container maxWidth="lg">
        <Toolbar className="header-toolbar">
          <Box className="header-logo">
            {data.logo}
          </Box>
          <Box className="header-nav-desktop" ref={navRef}>
            {data.menuItems.map((item, index) => (
              <button
                key={index}
                className="header-nav-item"
                onClick={() => scrollToSection(item.path)}
              >
                {item.label}
              </button>
            ))}
          </Box>
          <Box className="header-cta-desktop">
            <Button onClick={() => scrollToSection('#contact')}>{data.ctaButtonText}</Button>
          </Box>
          <Box className="header-mobile-menu">
            <IconButton onClick={handleMenuOpen} color="inherit">
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              className="header-mobile-list"
              PaperProps={{ className: 'header-mobile-paper' }}
            >
              {data.menuItems.map((item, index) => (
                <MenuItem key={index} onClick={() => scrollToSection(item.path)} className="header-mobile-item">
                  {item.label}
                </MenuItem>
              ))}
              <MenuItem className="header-mobile-item">
                <Button size="small" onClick={() => scrollToSection('#contact')}>
                  {data.ctaButtonText}
                </Button>
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
})

export default Header
