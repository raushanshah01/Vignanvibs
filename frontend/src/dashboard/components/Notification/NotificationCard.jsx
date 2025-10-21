// src/dashboard/components/Notification/NotificationCard.jsx
import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import InfoIcon from '@mui/icons-material/Info';

const NotificationCard = ({ note }) => {
  const getIcon = () => {
    switch (note.type) {
      case 'success':
        return <CheckCircleIcon color="success" />;
      case 'warning':
        return <WarningIcon color="warning" />;
      case 'info':
        return <InfoIcon color="info" />;
      default:
        return <NotificationsActiveIcon color="action" />;
    }
  };

  return (
    <Card
      sx={{
        display: 'flex',
        alignItems: 'center',
        p: 2,
        bgcolor: note.read ? 'white' : '#e3f2fd',
        boxShadow: 2,
        borderRadius: 2,
      }}
    >
      <Box sx={{ mr: 2 }}>{getIcon()}</Box>
      <CardContent sx={{ flex: 1, p: 0 }}>
        <Typography variant="subtitle1" fontWeight="bold">
          {note.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {note.message}
        </Typography>
        <Typography variant="caption" color="text.disabled">
          {note.time}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default NotificationCard;
