import React from 'react';
import { Box, Typography } from '@mui/material';
// No need to import CssBaseline, Drawer, Topbar, Sidebar, or useLocation/useState/handleDrawerToggle
// These are handled by the parent layout component.

import AllEvents from './components/events/AllEvents';
import MyRegisteredEvents from './components/events/MyRegisteredEvents';
import UpcomingEvents from './components/events/UpcomingEvents';
import EventCategories from './components/events/EventCategories';
import EventCalendar from './components/events/EventCalendar';
import PastEvents from './components/events/PastEvents';
import EventNotifications from './components/events/EventNotifications';
import HotEventsScroll from './components/events/HotEventsScroll'; // <-- NEW IMPORT

const EventMenu = () => {

  return (
    // Only return the content area wrapped in a Box. 
    <Box>
      

      {/* Event Sections */}
      <EventCategories />
      
      {/* 🌶️ HOT START SCROLL BANNER */}
      <HotEventsScroll />
      
      <AllEvents />
      <UpcomingEvents />
      <PastEvents />
      <EventCalendar /> 
      <EventNotifications />
    </Box>
  );
};

export default EventMenu;