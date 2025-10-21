import React from "react";
import { Card, CardContent, Typography, List, ListItem, ListItemText } from "@mui/material";

const PersonalInfo = () => (
  <Card elevation={3} sx={{ borderRadius: 3 }}>
    <CardContent>
      <Typography variant="h6" gutterBottom fontWeight={600}>
        Personal Information
      </Typography>
      <List>
        <ListItem>
          <ListItemText primary="Course" secondary="B.Tech - Computer Science" />
        </ListItem>
        <ListItem>
          <ListItemText primary="Email" secondary="raushan@vignan.ac.in" />
        </ListItem>
        <ListItem>
          <ListItemText primary="Phone" secondary="+91 9876543210" />
        </ListItem>
      </List>
    </CardContent>
  </Card>
);

export default PersonalInfo;
