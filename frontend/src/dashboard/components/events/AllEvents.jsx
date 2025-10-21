import React from 'react';
import { Box, Typography, Card, Grid, Button } from '@mui/material';

const AllEvents = () => {
  const events = [
    { name: 'Coding Contest', date: '2025-10-10' },
    { name: 'Cultural Fest', date: '2025-10-12' },
    { name: 'Sports Meet', date: '2025-10-15' },
  ];

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        All Events
      </Typography>
      <Grid container spacing={2}>
        {events.map((event, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ p: 2, boxShadow: 2 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {event.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {event.date}
              </Typography>
              <Button variant="contained" sx={{ mt: 1 }}>Register</Button>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AllEvents;
