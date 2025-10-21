import React from 'react';
import { Box, Typography, Card } from '@mui/material';

const EventNotifications = () => {
  const notifications = [
    'Coding Contest registration open!',
    'Cultural Fest schedule updated.',
  ];

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Event Notifications
      </Typography>
      {notifications.map((note, index) => (
        <Card sx={{ p: 2, boxShadow: 2, mb: 1 }} key={index}>
          <Typography variant="body2">{note}</Typography>
        </Card>
      ))}
    </Box>
  );
};

export default EventNotifications;
