import React from "react";
import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Grid,
  Box,
} from "@mui/material";
import { Home, Event, EmojiEvents, Group, Star } from "@mui/icons-material";

const menuItems = [
  { id: "feed", title: "My Feed", icon: <Home fontSize="large" color="primary" /> },
  { id: "events", title: "Register Event", icon: <Event fontSize="large" color="primary" /> },
  { id: "achievements", title: "Achievements", icon: <EmojiEvents fontSize="large" color="primary" /> },
  { id: "club", title: "Club Member", icon: <Group fontSize="large" color="primary" /> },
  { id: "certificates", title: "Certificates", icon: <Star fontSize="large" color="primary" /> },
];

const MenuOptions = ({ onSelect }) => (
  <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
    <Grid container spacing={2} sx={{ maxWidth: 1200, justifyContent: "center" }}>
      {menuItems.map((item) => (
        <Grid item xs={12} sm={6} md={2.4} key={item.id}>
          <Card
            elevation={3}
            sx={{
              borderRadius: 3,
              textAlign: "center",
              transition: "transform 0.2s, box-shadow 0.2s",
              "&:hover": { transform: "translateY(-5px)", boxShadow: 6 },
            }}
            onClick={() => onSelect(item.id)}
          >
            <CardActionArea>
              <CardContent>
                <Box sx={{ mb: 1 }}>{item.icon}</Box>
                <Typography variant="body1" fontWeight={600}>
                  {item.title}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default MenuOptions;
