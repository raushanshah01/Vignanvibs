// NonTechClubs.jsx
import React, { useState } from "react";
import { Box, Grid, Card, CardContent, Typography, CardActionArea, Tabs, Tab } from "@mui/material";
import { Groups, EmojiEvents, Science, SportsSoccer, SportsBasketball } from "@mui/icons-material";

// Sample Non-Tech Clubs Data with multiple activities/events per club
const nonTechClubs = [
  {
    id: "ncc",
    name: "NCC",
    activities: [
      { title: "Drill Practice", description: "Regular NCC drill and training sessions.", icon: <Groups fontSize="large" color="primary" /> },
      { title: "Parade Participation", description: "Participate in national parades and events.", icon: <Groups fontSize="large" color="primary" /> },
    ],
  },
  {
    id: "nss",
    name: "NSS",
    activities: [
      { title: "Blood Donation Camp", description: "Organize and participate in blood donation drives.", icon: <EmojiEvents fontSize="large" color="primary" /> },
      { title: "Community Service", description: "Volunteering for local community projects.", icon: <EmojiEvents fontSize="large" color="primary" /> },
    ],
  },
  {
    id: "ueac",
    name: "UEAC",
    activities: [
      { title: "College Fest Planning", description: "Plan and manage college fests and events.", icon: <Science fontSize="large" color="primary" /> },
      { title: "Workshops", description: "Conduct workshops and seminars for students.", icon: <Science fontSize="large" color="primary" /> },
    ],
  },
  {
    id: "sac",
    name: "SAC",
    activities: [
      { title: "Sports Meet", description: "Organize inter-college sports events.", icon: <SportsSoccer fontSize="large" color="primary" /> },
      { title: "Cultural Programs", description: "Manage cultural events and competitions.", icon: <SportsBasketball fontSize="large" color="primary" /> },
    ],
  },
];

const NonTechClubs = () => {
  const [selectedClub, setSelectedClub] = useState("ncc");

  const handleChange = (event, newValue) => {
    setSelectedClub(newValue);
  };

  const currentClub = nonTechClubs.find((club) => club.id === selectedClub);

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, textAlign: "center", fontWeight: 700 }}>
        Non-Tech Clubs
      </Typography>

      {/* Club Tabs */}
      <Box sx={{ mb: 3, display: "flex", justifyContent: "center" }}>
        <Tabs value={selectedClub} onChange={handleChange} textColor="primary" indicatorColor="primary" centered>
          {nonTechClubs.map((club) => (
            <Tab key={club.id} label={club.name} value={club.id} />
          ))}
        </Tabs>
      </Box>

      {/* Display Activities/Events for Selected Club */}
      <Grid container spacing={3} justifyContent="center">
        {currentClub?.activities.map((activity, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: 6,
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": { transform: "translateY(-10px)", boxShadow: 12 },
              }}
            >
              <CardActionArea>
                <CardContent sx={{ textAlign: "center" }}>
                  <Box sx={{ mb: 2 }}>{activity.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    {activity.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {activity.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default NonTechClubs;
