import React from 'react';
import { Box, Card, CardMedia, Typography, Chip } from '@mui/material';

// Sample data (kept as is)
const featuredEvents = [
  { id: 1, title: 'Hackathon 2026', tag: 'Technical', imageUrl: 'https://images.squarespace-cdn.com/content/v1/5e6542d2ae16460bb741a9eb/1603318636443-A846ACUKNYUBA0RPLJ94/marvin-meyer-SYTO3xs06fU-unsplash.jpg', color: '#4f46e5' },
  { id: 2, title: 'Annual Cultural Fest', tag: 'Cultural', imageUrl: 'https://i.ytimg.com/vi/lPQ4inwLiFk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCWJ6QVZKkGwVfSTJCF569jE0sArg', color: '#ec4899' },
  { id: 3, title: 'Vignan Sports Day', tag: 'Sports', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpu0TKdCJsh57wwG4bShRwXjO6vrVmp4FtIA&s', color: '#10b981' },
  { id: 4, title: 'Robotics Workshop', tag: 'Workshop', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhgnrNTf0L-Z9d3OmER_LKmOakS-YWq7XpIA&s', color: '#f59e0b' },
];

// Duplicate the list to create the seamless infinite loop effect
const scrollList = [...featuredEvents, ...featuredEvents];

// Define the gap size as a CSS variable for consistent calculation
const GAP_SIZE = '24px'; 

const HotEventsScroll = () => {
  return (
    <Box 
      sx={{ 
        '--gap': GAP_SIZE,
        mb: 4, 
        overflow: 'hidden', 
        borderRadius: 4,
        boxShadow: 8,
        maxWidth: '100%',
        position: 'relative',
        height: { xs: 150, sm: 200, md: 250 },
        // 🌶️ FIX: Set a light gray background color to make it visible
        bgcolor: 'grey.100', // Use a light gray from MUI palette 
      }}
    >
      <Box
        sx={{
          display: 'flex',
          gap: 3, 
          animation: 'scroll-left 30s linear infinite', 
          height: '100%',
          width: 'max-content', 
        }}
      >
        {scrollList.map((event, index) => (
          <Card
            key={index}
            sx={{
              minWidth: { xs: 280, sm: 350, md: 450 },
              flex: '0 0 auto',
              height: '100%',
              borderRadius: 3,
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'transform 0.3s',
              '&:hover': { transform: 'scale(1.05)' },
            }}
          >
            <CardMedia 
              component="img"
              image={event.imageUrl}
              alt={event.title}
              sx={{ height: '100%', width: '100%', objectFit: 'cover' }}
              // Fallback image in case the source fails
              onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/450x250/374151/ffffff?text=Event+Poster"; }}
            />
            
            {/* Title Overlay */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                p: 2,
                background: 'linear-gradient(transparent, rgba(0,0,0,0.4))',
                color: 'white',
              }}
            >
              <Chip 
                label={event.tag} 
                size="small" 
                sx={{ 
                    bgcolor: event.color, 
                    color: 'white', 
                    fontWeight: 'bold', 
                    mb: 1 
                }}
              />
              <Typography variant="h6" fontWeight={700}>
                {event.title}
              </Typography>
            </Box>
          </Card>
        ))}
      </Box>

      {/* CSS for infinite scroll animation */}
      <style>
        {`
          @keyframes scroll-left {
            0% { 
                transform: translateX(0); 
            }
            100% { 
                transform: translateX(-50%); 
            }
          }
        `}
      </style>
    </Box>
  );
};

export default HotEventsScroll;