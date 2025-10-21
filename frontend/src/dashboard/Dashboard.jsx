import React, { useState } from 'react';
import { Box, CssBaseline, Drawer } from '@mui/material';
import { useLocation } from 'react-router-dom';
import Topbar from './components/Home/Topbar';
import ContentArea from './components/Home/ContentArea';
import Sidebar, { drawerWidth } from './components/Home/Sidebar';

const Dashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const location = useLocation();

  // Map paths to Topbar titles
  const pageTitles = {
    '/dashboard': 'Home',
    '/events': 'Events',
    '/notifications': 'Notifications',
    '/profile': 'Profile',
    '/settings': 'Settings',
  };
  const pageTitle = pageTitles[location.pathname] || 'Home';

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* Topbar */}
      <Topbar handleDrawerToggle={handleDrawerToggle} drawerWidth={drawerWidth} pageTitle={pageTitle} />

      {/* Sidebar */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        {/* Mobile Drawer */}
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
          <Sidebar />
        </Drawer>

        {/* Desktop Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          <Sidebar />
        </Drawer>
      </Box>

      {/* Main Content */}
      <ContentArea />
    </Box>
  );
};

export default Dashboard;
