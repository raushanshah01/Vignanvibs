import React from 'react';
import { Box, Typography, Card, Grid } from '@mui/material';

const PastEvents = () => {
  const pastEvents = [
    { name: 'Hackathon', date: '2025-09-20' },
  ];

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Past Events
      </Typography>
      <Grid container spacing={2}>
        {pastEvents.map((event, index) => (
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

export default PastEvents;
