// src/dashboard/components/Notification/NotificationHeader.jsx
import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';

const NotificationHeader = () => {
  return (
    <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Typography variant="h4" fontWeight="bold">
        Notifications
      </Typography>
      <Stack direction="row" spacing={2}>
        <Button variant="contained" color="primary">
          Mark All as Read
        </Button>
        <Button variant="outlined" color="error">
          Clear All
        </Button>
      </Stack>
    </Box>
  );
};

export default NotificationHeader;
