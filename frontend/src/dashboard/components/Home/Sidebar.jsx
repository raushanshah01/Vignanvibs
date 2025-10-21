// src/dashboard/components/Home/Sidebar.jsx (UPDATED)
import React, { useState } from 'react';
import { Box, Typography, Divider, List, ListItem, ListItemButton, ListItemIcon, ListItemText, IconButton, Collapse } from '@mui/material';
import { Link, useLocation, useNavigate } from 'react-router-dom'; // <-- Imported useNavigate
import HomeIcon from '@mui/icons-material/Home';
import EventIcon from '@mui/icons-material/Event';
import GroupsIcon from '@mui/icons-material/Groups';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ScienceIcon from '@mui/icons-material/Science';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

export const drawerWidth = 240;

const Sidebar = ({ setUser }) => { // <-- Accepts setUser prop
  const location = useLocation();
  const navigate = useNavigate();
  const [clubOpen, setClubOpen] = useState(false);

  const handleClubClick = () => setClubOpen(!clubOpen);

  const handleLogout = () => {
    localStorage.removeItem('user'); // Clear data
    setUser(null); // Update state to trigger redirect to login
    navigate('/login'); // Navigate to login page
  };

  const menuItems = [
    { text: 'Home', icon: <HomeIcon />, path: '/dashboard' },
    { text: 'Events', icon: <EventIcon />, path: '/events' },
    { text: 'Notifications', icon: <NotificationsIcon />, path: '/notifications' },
    { text: 'Profile', icon: <AccountCircleIcon />, path: '/profile' },
  ];

  return (
    <Box sx={{ textAlign: 'center', bgcolor: '#f8fafc', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', p: 1 }}>
      <Box>
        <Typography variant="h5" sx={{ my: 2, color: '#4f46e5', fontWeight: 'bold' }}>
          VignanVibes
        </Typography>
        <Divider />
        <List>
          {menuItems.map((item) => {
            // Insert Club menu after Events
            if (item.text === 'Notifications') {
              return (
                <React.Fragment key={item.text}>
                  {/* Club Dropdown */}
                  <ListItem disablePadding>
                    <ListItemButton onClick={handleClubClick}>
                      <ListItemIcon sx={{ color: '#4f46e5' }}>
                        <GroupsIcon />
                      </ListItemIcon>
                      <ListItemText primary="Club" />
                      {clubOpen ? <ExpandLess /> : <ExpandMore />}
                    </ListItemButton>
                  </ListItem>
                  <Collapse in={clubOpen} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      <ListItemButton sx={{ pl: 4 }} component={Link} to="/club/non-tech" selected={location.pathname === '/club/non-tech'}>
                        <ListItemIcon sx={{ color: '#4f46e5' }}>
                          <ScienceIcon />
                        </ListItemIcon>
                        <ListItemText primary="Non-Tech" />
                      </ListItemButton>
                      <ListItemButton sx={{ pl: 4 }} component={Link} to="/club/tech" selected={location.pathname === '/club/tech'}>
                        <ListItemIcon sx={{ color: '#4f46e5' }}>
                          <EmojiEventsIcon />
                        </ListItemIcon>
                        <ListItemText primary="Tech" />
                      </ListItemButton>
                    </List>
                  </Collapse>

                  {/* Render the Notifications item */}
                  <ListItem disablePadding>
                    <ListItemButton
                      component={Link}
                      to={item.path}
                      selected={location.pathname === item.path}
                    >
                      <ListItemIcon sx={{ color: '#4f46e5' }}>
                        {item.icon}
                      </ListItemIcon>
                      <ListItemText primary={item.text} />
                    </ListItemButton>
                  </ListItem>
                </React.Fragment>
              );
            }

            // Regular menu item
            return (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  selected={location.pathname === item.path}
                >
                  <ListItemIcon sx={{ color: '#4f46e5' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      {/* Bottom Section */}
      <Box>
        <Divider sx={{ mb: 1 }} />
        <ListItem disablePadding>
          {/* Logout Button now calls handleLogout */}
          <ListItemButton onClick={handleLogout} sx={{ color: 'error.main' }}>
            <ListItemIcon sx={{ color: 'error.main' }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2, gap: 1 }}>
          <IconButton component="a" href="https://www.facebook.com" target="_blank" color="primary">
            <FacebookIcon />
          </IconButton>
          <IconButton component="a" href="https://www.instagram.com" target="_blank" color="secondary">
            <InstagramIcon />
          </IconButton>
          <IconButton component="a" href="https://www.twitter.com" target="_blank" color="info">
            <TwitterIcon />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default Sidebar;