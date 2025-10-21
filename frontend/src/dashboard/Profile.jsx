// src/dashboard/Profile.jsx (FINALIZED)
import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
// Content imports
import ProfileHeader from "./components/Profile/ProfileHeader";
import Achievements from "./components/Profile/Achievements";
import MenuOptions from "./components/Profile/MenuOptions";
import MyFeed from "./components/Profile/MyFeed"; 
import RegisterEvent from "./components/Profile/RegisterEvent";
// Placeholder imports for missing components
import ActivityOverview from "./components/Profile/ActivityOverview";
import PersonalInfo from "./components/Profile/PersonalInfo"; 


const Profile = ({ user, setUser }) => { // <-- Receives user and setUser from App.jsx/Layout
  const [activeSection, setActiveSection] = useState("feed"); 

  // Function to render the correct component based on activeSection state
  const renderSection = () => {
    switch (activeSection) {
      case "feed":
        return <MyFeed />;
      case "events":
        return <RegisterEvent />;
      case "achievements":
        return <Achievements />;
      case "club":
        // Fallback for Club member page (could use NonTechClubs)
        return <PersonalInfo />; 
      case "certificates":
        // Placeholder/ActivityOverview for Certificates section
        return <ActivityOverview />; 
      default:
        return <MyFeed />;
    }
  };

  return (
    <Box>
      
      {/* 1. Dynamic Profile Header - Pass data for display/editing */}
      <ProfileHeader initialData={user} setUser={setUser} /> 

      {/* 2. Menu Options */}
      <Box sx={{ mt: 2 }}>
        <MenuOptions onSelect={setActiveSection} /> 
      </Box>

      {/* 3. Dynamic Main Section */}
      <Box sx={{ mt: 3 }}>
        {renderSection()}
      </Box>
    </Box>
  );
};

export default Profile;