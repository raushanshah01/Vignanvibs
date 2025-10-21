import React from 'react';
import { Box, Typography, Card, Grid } from '@mui/material';

const MyRegisteredEvents = () => {
  const registeredEvents = [
    { name: 'Coding Contest', date: '2025-10-10' },
    { name: 'Sports Meet', date: '2025-10-15' },
  ];

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        My Registered Events
      </Typography>
      <Grid container spacing={2}>
        {registeredEvents.map((event, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ p: 2, boxShadow: 2 }}>
              <Typography variant="subtitle1">{event.name}</Typography>
              <Typography variant="body2" color="text.secondary">{event.date}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default MyRegisteredEvents;
