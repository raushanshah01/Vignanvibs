import React from "react";
import { Card, CardContent, Typography, LinearProgress, List, ListItem } from "@mui/material";

const ActivityOverview = () => (
  <Card elevation={3} sx={{ borderRadius: 3 }}>
    <CardContent>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Activity Overview
      </Typography>
      <Typography variant="body2">Events Attended: 8 / 10</Typography>
      <LinearProgress variant="determinate" value={80} sx={{ my: 2 }} />
      <Typography variant="subtitle1" gutterBottom>
        Live Notifications
      </Typography>
      <List dense>
        <ListItem>📢 New Event: HackFest 2025 announced!</ListItem>
        <ListItem>⚠️ Reminder: Poster Submission closes today!</ListItem>
      </List>
    </CardContent>
  </Card>
);

export default ActivityOverview;
