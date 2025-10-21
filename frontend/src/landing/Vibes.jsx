import React from 'react';
import { Container, Card, CardContent, Typography, Box } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import SpeedIcon from '@mui/icons-material/Speed';
import SettingsIcon from '@mui/icons-material/Settings';

const Vibes = () => {
  const featureList = [
    { title: "Event Registration", desc: "Easily sign up for any event using your student ID with just a few clicks.", icon: <CheckCircleIcon sx={{ fontSize: 40 }} />, color: '#4f46e5' },
    { title: "Live Notifications", desc: "Stay updated with instant event alerts, schedules, and important announcements in real-time.", icon: <NotificationsActiveIcon sx={{ fontSize: 40 }} />, color: '#ec4899' },
    { title: "Profile Dashboard", desc: "Track all your registered events, monitor achievements, and manage participation records.", icon: <SpeedIcon sx={{ fontSize: 40 }} />, color: '#10b981' },
    { title: "Admin Management", desc: "Organizers get powerful tools to create, schedule, manage participants, and send mass notifications.", icon: <SettingsIcon sx={{ fontSize: 40 }} />, color: '#f59e0b' },
  ];

  // Duplicate list for smooth infinite scroll
  const scrollList = [...featureList, ...featureList];

  return (
    <Box id="features" sx={{ py: { xs: 5, md: 10 }, bgcolor: 'background.paper' }}>
      <Container>
        <Typography variant="h3" sx={{ fontWeight: 'bold', textAlign: 'center', mb: 2 }}>
          The <Box component="span" sx={{ color: '#ec4899' }}>Vibes</Box> of Vignan
        </Typography>

        <Typography
          variant="h6"
          sx={{ textAlign: 'center', color: 'text.secondary', mb: 6, maxWidth: '650px', mx: 'auto' }}
        >
          Everything you need to experience and manage campus life seamlessly.
        </Typography>

        {/* Infinite Scroll Container */}
        <Box sx={{ display: 'flex', overflow: 'hidden', pb: 2 }}>
          <Box
            sx={{
              display: 'flex',
              gap: 4, // <- Increased gap between cards
              animation: 'scroll 20s linear infinite',
            }}
          >
            {scrollList.map((feature, index) => (
              <Card
                key={index}
                sx={{
                  minWidth: 250,
                  flex: '0 0 auto',
                  p: 3,
                  textAlign: 'center',
                  borderRadius: 4,
                  boxShadow: 4,
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': { transform: 'translateY(-10px)', boxShadow: 8 },
                }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                    bgcolor: `${feature.color}22`,
                    color: feature.color,
                  }}
                >
                  {feature.icon}
                </Box>

                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {feature.desc}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Container>

      {/* CSS for infinite scroll */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>
    </Box>
  );
};

export default Vibes;
