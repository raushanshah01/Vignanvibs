import React from 'react';
import { Box, Typography, Card, Grid } from '@mui/material';

const UpcomingEvents = () => {
  const upcoming = [
    { name: 'Cultural Fest', date: '2025-10-12', time: '5:00 PM' },
  ];

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Upcoming Events
      </Typography>
      <Grid container spacing={2}>
        {upcoming.map((event, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ p: 2, boxShadow: 2 }}>
              <Typography variant="subtitle1">{event.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {event.date} | {event.time}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default UpcomingEvents;
