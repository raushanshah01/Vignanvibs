import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Grid,
  TextField,
  MenuItem,
  InputAdornment,
  Tabs,
  Tab,
  Chip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

// Sample Event Data
const upcomingEvents = [
  {
    id: 1,
    name: "Robotics Workshop",
    category: "Coding",
    date: "Oct 12, 2025",
    time: "10:00 AM - 4:00 PM",
    location: "CSE Lab 3",
    description: "Hands-on robotics workshop for students.",
    image: "https://source.unsplash.com/600x300/?robotics",
    featured: true,
  },
  {
    id: 2,
    name: "Cultural Fest - Dance Competition",
    category: "Cultural",
    date: "Oct 20, 2025",
    time: "5:00 PM - 9:00 PM",
    location: "Main Auditorium",
    description: "Showcase your dance skills and win prizes!",
    image: "https://source.unsplash.com/600x300/?dance",
    featured: false,
  },
];

const pastEvents = [
  {
    id: 3,
    name: "Inter-Department Cricket",
    category: "Sports",
    date: "Sep 10, 2025",
    time: "2:00 PM - 6:00 PM",
    location: "Sports Ground",
    description: "Competed with other departments in cricket.",
    image: "https://source.unsplash.com/600x300/?cricket",
    featured: false,
    attended: true,
  },
];

const categories = ["All", "Coding", "Cultural", "Sports", "Workshops"];

const RegisterEvent = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => setTabValue(newValue);

  const filteredUpcoming = upcomingEvents.filter(
    (event) =>
      (selectedCategory === "All" || event.category === selectedCategory) &&
      event.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPast = pastEvents.filter((event) =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderEventCard = (event, isUpcoming = true) => (
    <Grid item xs={12} md={4} key={event.id}>
      <Card
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          position: "relative",
          boxShadow: 6,
          transition: "transform 0.3s, box-shadow 0.3s",
          "&:hover": {
            transform: "translateY(-10px)",
            boxShadow: 12,
          },
        }}
      >
        <Box sx={{ position: "relative" }}>
          <CardMedia component="img" height="180" image={event.image} alt={event.name} />
          {event.featured && isUpcoming && (
            <Chip
              label="Featured"
              color="warning"
              sx={{
                position: "absolute",
                top: 16,
                left: 16,
                fontWeight: 600,
                borderRadius: 2,
                px: 1.5,
              }}
            />
          )}
          {event.attended && !isUpcoming && (
            <Chip
              label="Attended"
              color="success"
              sx={{
                position: "absolute",
                top: 16,
                left: 16,
                fontWeight: 600,
                borderRadius: 2,
                px: 1.5,
              }}
            />
          )}
          <Chip
            label={event.category}
            color="primary"
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              fontWeight: 600,
              borderRadius: 2,
              px: 1.5,
            }}
          />
        </Box>
        <CardContent sx={{ bgcolor: "rgba(255,255,255,0.9)" }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            {event.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {event.date} | {event.time}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            📍 {event.location}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {event.description}
          </Typography>
        </CardContent>
        <CardActions sx={{ justifyContent: "center", mb: 2 }}>
          <Button
            variant="contained"
            color={isUpcoming ? "primary" : "success"}
            sx={{
              borderRadius: 3,
              px: 3,
              py: 1.2,
              fontWeight: 600,
              background: isUpcoming
                ? "linear-gradient(45deg, #2196f3, #21cbf3)"
                : "linear-gradient(45deg, #4caf50, #81c784)",
              "&:hover": {
                background: isUpcoming
                  ? "linear-gradient(45deg, #1976d2, #1de9b6)"
                  : "linear-gradient(45deg, #388e3c, #66bb6a)",
              },
            }}
          >
            {isUpcoming ? "Register Now" : "View Details"}
          </Button>
        </CardActions>
      </Card>
    </Grid>
  );

  return (
    <Box sx={{ mt: 3, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* Centered Title */}
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, textAlign: "center" }}>
        Register Event
      </Typography>

      {/* Centered Tabs */}
      <Tabs
        value={tabValue}
        onChange={handleTabChange}
        textColor="primary"
        indicatorColor="primary"
        sx={{ mb: 3, justifyContent: "center", display: "flex" }}
      >
        <Tab label="Upcoming Events" />
        <Tab label="Past Participated Events" />
      </Tabs>

      {/* Filters & Search Centered */}
      <Grid container spacing={2} sx={{ mb: 3, justifyContent: "center", alignItems: "center" }}>
        {tabValue === 0 && (
          <Grid item>
            <TextField
              select
              label="Category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              variant="outlined"
              sx={{
                width: 130,
                borderRadius: 3,
                background: "#f5f5f5",
                boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
              }}
            >
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        )}
        <Grid item>
          <TextField
            placeholder="Search Events"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            variant="outlined"
            sx={{
              width: 500,
              borderRadius: 3,
              background: "linear-gradient(145deg, #ffffff, #e0f0ff)",
              boxShadow: "0 4px 12px rgba(33, 150, 243, 0.15)",
              "& .MuiOutlinedInput-root": { borderRadius: 3 },
              "&:hover": { boxShadow: "0 6px 18px rgba(33, 150, 243, 0.25)" },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#2196f3" }} />
                </InputAdornment>
              ),
            }}
          />
        </Grid>
      </Grid>

      {/* Event Cards */}
      <Grid container spacing={3} sx={{ justifyContent: "center" }}>
        {tabValue === 0
          ? filteredUpcoming.map((event) => renderEventCard(event))
          : filteredPast.map((event) => renderEventCard(event, false))}
        {(tabValue === 0 ? filteredUpcoming : filteredPast).length === 0 && (
          <Typography variant="body1" sx={{ m: 2 }}>
            No events found.
          </Typography>
        )}
      </Grid>
    </Box>
  );
};

export default RegisterEvent;
