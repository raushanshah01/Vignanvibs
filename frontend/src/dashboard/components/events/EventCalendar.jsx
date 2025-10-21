import React from 'react';
import { Box, Typography, Card } from '@mui/material';

const EventCalendar = () => {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Event Calendar
      </Typography>
      <Card sx={{ p: 2, boxShadow: 2 }}>
        {/* Integrate react-calendar or FullCalendar here */}
        Calendar will be here
      </Card>
    </Box>
  );
};

export default EventCalendar;
