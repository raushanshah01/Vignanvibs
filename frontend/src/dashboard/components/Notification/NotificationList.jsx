// src/dashboard/components/Notification/NotificationList.jsx
import React from 'react';
import { Box, Stack } from '@mui/material';
import NotificationCard from './NotificationCard';

const NotificationList = ({ notifications }) => {
  return (
    <Box>
      <Stack spacing={2}>
        {notifications.map((note) => (
          <NotificationCard key={note.id} note={note} />
        ))}
      </Stack>
    </Box>
  );
};

export default NotificationList;
