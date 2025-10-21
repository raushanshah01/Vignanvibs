import React, { useState, useEffect } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Box, Container, Link } from '@mui/material';

const Header = () => {
  const [elevated, setElevated] = useState(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setElevated(true);
      } else {
        setElevated(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={elevated ? 4 : 0}
      sx={{
        backgroundColor: elevated ? 'rgba(255,255,255,0.95)' : 'transparent',
        color: elevated ? 'black' : 'white',
        transition: 'all 0.4s ease',
      }}
    >
      <Container>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          {/* Logo */}
          <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1.8rem' }}>
            <span style={{ color: '#4f46e5' }}>Vignan</span>
            <span style={{ color: '#ec4899' }}> Vibes</span>
          </Typography>

          {/* Navigation Links */}
          <Box sx={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            {['Home', 'About', 'features', 'Contact'].map((link) => (
              <Link
                key={link}
                href={`#${link.toLowerCase()}`}
                underline="none"
                sx={{
                  color: elevated ? 'black' : 'white',
                  fontWeight: 500,
                  position: 'relative',
                  '&:hover': {
                    color: '#4f46e5',
                  },
                  transition: 'color 0.3s ease',
                }}
              >
                {link}
              </Link>
            ))}

            {/* Login Button */}
            <Button
              variant="contained"
              href="/login"
              sx={{
                backgroundColor: '#ec4899',
                '&:hover': {
                  backgroundColor: '#d02582',
                },
                borderRadius: '50px',
                fontWeight: 'bold',
                paddingX: 3,
              }}
            >
              Login
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
