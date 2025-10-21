// src/dashboard/DashboardLayout.jsx
import React, { useState } from 'react';
import { Box, CssBaseline, Drawer } from '@mui/material';
import { useLocation } from 'react-router-dom';
import Topbar from './components/Home/Topbar';
import Sidebar, { drawerWidth } from './components/Home/Sidebar';

// Utility to determine the page title from the path
const getPageTitle = (pathname) => {
  const pageTitles = {
    '/dashboard': 'Home Dashboard',
    '/events': 'Events Menu',
    '/notifications': 'Notifications',
    '/profile': 'My Profile',
    '/settings': 'Settings',
    '/club/non-tech': 'Non-Tech Clubs',
    '/club/tech': 'Tech Clubs',
  };
  const matchingPath = Object.keys(pageTitles).find(path => pathname.startsWith(path));
  return pageTitles[matchingPath] || 'Dashboard';
};

// This component wraps the actual page content (children)
const DashboardLayout = ({ children, user, setUser }) => { 
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* Topbar (passed user/setUser for logout/profile access) */}
      <Topbar 
        handleDrawerToggle={handleDrawerToggle} 
        drawerWidth={drawerWidth} 
        pageTitle={pageTitle}
        user={user} // Pass user data
        setUser={setUser} // Pass setUser for logout
      />

      {/* Sidebar Navigation */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {/* Sidebar also needs setUser for logout logic */}
          <Sidebar setUser={setUser} />
        </Drawer>

        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {/* Sidebar also needs setUser for logout logic */}
          <Sidebar setUser={setUser} />
        </Drawer>
      </Box>

      {/* Main Content Area (renders the specific page content) */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: '#f4f6f8',
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          // Adjust padding top to clear the fixed Topbar (assuming Topbar height is ~64px)
          pt: { xs: '70px', sm: '80px' }, 
        }}
      >
        {children} {/* Renders DashboardContent, Profile, Events, etc. */}
      </Box>
    </Box>
  );
};

export default DashboardLayout;