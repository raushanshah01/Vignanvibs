import React, { useState } from 'react';
import { Box } from '@mui/material'; 
// Removed imports: CssBaseline, Drawer, Topbar, Sidebar, useLocation, drawerWidth

import NotificationHeader from './components/Notification/NotificationHeader';
import NotificationList from './components/Notification/NotificationList';
import NotificationEmpty from './components/Notification/NotificationEmpty';

const Notifications = () => {
  // Sample notification data (keep this for content display)
  const notifications = [
    {
      id: 1,
      title: 'Event Registration Successful 🎉',
      message: 'You have successfully registered for the Coding Contest.',
      time: '2h ago',
      type: 'success',
      read: false,
    },
    {
      id: 2,
      title: 'New Event Available',
      message: 'The Tech Quiz event is now open for registration.',
      time: '5h ago',
      type: 'info',
      read: true,
    },
    {
      id: 3,
      title: 'Event Reminder',
      message: 'Cultural Fest starts tomorrow at 10:00 AM.',
      time: '1d ago',
      type: 'warning',
      read: false,
    },
  ];

  return (
    // Return only the main content box (without layout logic)
    <Box> 
      <NotificationHeader />

      {notifications.length > 0 ? (
        <NotificationList notifications={notifications} />
      ) : (
        <NotificationEmpty />
      )}
    </Box>
  );
};

export default Notifications;