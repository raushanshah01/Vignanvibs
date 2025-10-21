// src/dashboard/components/Notification/NotificationEmpty.jsx
import React from 'react';
import { Box, Typography } from '@mui/material';
import NotificationsOffIcon from '@mui/icons-material/NotificationsOff';

const NotificationEmpty = () => {
  return (
    <Box
      sx={{
        textAlign: 'center',
        mt: 10,
        color: 'text.secondary',
      }}
    >
      <NotificationsOffIcon sx={{ fontSize: 60, mb: 2, color: 'grey.500' }} />
      <Typography variant="h6">No new notifications</Typography>
      <Typography variant="body2">You’re all caught up!</Typography>
    </Box>
  );
};

export default NotificationEmpty;
