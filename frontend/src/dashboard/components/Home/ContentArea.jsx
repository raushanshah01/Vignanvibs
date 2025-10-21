import React, { useEffect, useState } from 'react';
import { Box, Typography, Grid, Card, Button, Stack, Chip } from '@mui/material';
// Toolbar is no longer imported or used.

import EventIcon from '@mui/icons-material/Event';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import NotificationsIcon from '@mui/icons-material/Notifications';
import HistoryIcon from '@mui/icons-material/History';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import SchoolIcon from '@mui/icons-material/School';

// ⚠️ The user object should be passed as a prop from DashboardLayout/ProtectedRoute
const ContentArea = ({ user }) => { 
  // No need for local state initialization if 'user' is guaranteed by ProtectedRoute.
  // If user is null, the ProtectedRoute redirects to login.

  const stats = [
    { title: 'Registered Events', value: 3, icon: <CheckCircleIcon color="primary" fontSize="large" /> },
    { title: 'Upcoming Events', value: 2, icon: <EventIcon color="secondary" fontSize="large" /> },
    { title: 'Unread Notifications', value: 5, icon: <NotificationsIcon color="warning" fontSize="large" /> },
    { title: 'Participation History', value: 12, icon: <HistoryIcon color="success" fontSize="large" /> },
  ];

  const upcomingEvents = [
    { name: 'Coding Contest', date: '2025-10-10', time: '10:00 AM' },
    { name: 'Cultural Fest', date: '2025-10-12', time: '5:00 PM' },
    { name: 'Sports Meet', date: '2025-10-15', time: '8:00 AM' },
  ];

  const achievements = [
    { title: 'Top Coder', icon: <EmojiEventsIcon color="primary" /> },
    { title: 'Sports Star', icon: <SportsSoccerIcon color="secondary" /> },
    { title: 'Academic Excellence', icon: <SchoolIcon color="success" /> },
  ];

  const recentActivities = [
    { activity: 'Registered for Coding Contest', date: '2025-09-25' },
    { activity: 'Participated in Sports Meet', date: '2025-09-20' },
    { activity: 'Viewed Cultural Fest Details', date: '2025-09-18' },
  ];

  return (
    <Box
      component="main"
      // Note: The specific width/bgcolor styling should ideally be in DashboardLayout,
      // but is kept here temporarily for direct functionality.
      sx={{ flexGrow: 1, bgcolor: '#f9fafb', p: 3, minHeight: '100vh' }}
    >
      {/* ❌ REMOVED: The <Toolbar /> component which caused the extra space. */}
      
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
        Welcome Back, {user?.name || 'Student'} 👋
      </Typography>

      {/* Achievement Badges */}
      <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
        {achievements.map((ach, i) => (
          <Chip key={i} icon={ach.icon} label={ach.title} color="primary" variant="outlined" />
        ))}
      </Stack>

      {/* Stats Cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ display: 'flex', alignItems: 'center', p: 2, boxShadow: 2 }}>
              <Box sx={{ mr: 2 }}>{stat.icon}</Box>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">{stat.title}</Typography>
                <Typography variant="h6">{stat.value}</Typography>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Upcoming Events */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Upcoming Events</Typography>
        <Grid container spacing={2}>
          {upcomingEvents.map((event, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ p: 2, boxShadow: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold">{event.name}</Typography>
                <Typography variant="body2" color="text.secondary">{event.date} | {event.time}</Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Quick Actions */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Quick Actions</Typography>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <Button variant="contained" color="primary">Register for New Event</Button>
          <Button variant="contained" color="secondary">View All Events</Button>
          <Button variant="outlined" color="primary">Update Profile</Button>
          <Button variant="outlined" color="secondary">Download Schedule</Button>
          <Button variant="outlined" color="success">Feedback Form</Button>
        </Stack>
      </Box>

      {/* Announcements */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Announcements</Typography>
        <Card sx={{ p: 2, boxShadow: 2 }}>
          <Typography variant="body2" color="text.secondary">
            No new announcements yet. Stay tuned for updates!
          </Typography>
        </Card>
      </Box>

      {/* Recent Activities / Leaderboard */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Recent Activities</Typography>
        <Stack spacing={1}>
          {recentActivities.map((act, i) => (
            <Card key={i} sx={{ p: 1, px: 2, boxShadow: 1 }}>
              <Typography variant="body2">{act.activity}</Typography>
              <Typography variant="caption" color="text.secondary">{act.date}</Typography>
            </Card>
          ))}
        </Stack>
      </Box>
    </Box>
  );
};

export default ContentArea;