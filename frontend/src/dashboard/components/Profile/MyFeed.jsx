import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemText,
  Button,
} from "@mui/material";
import EventIcon from "@mui/icons-material/Event";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import RecommendIcon from "@mui/icons-material/Recommend";
import GroupIcon from "@mui/icons-material/Group";
import NewspaperIcon from "@mui/icons-material/Newspaper";

const MyFeed = () => {
  return (
    <Box sx={{ mt: 2 }}>
      {/* Section 1: Priority Announcements */}
      <Card
        sx={{
          mb: 3,
          borderRadius: 3,
          bgcolor: "#1e1e2f",
          color: "white",
          boxShadow: 4,
          "&:hover": { transform: "translateY(-3px)", boxShadow: 6, transition: "0.3s" },
        }}
      >
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 1 }}>
            <NotificationsActiveIcon sx={{ mr: 1, verticalAlign: "middle", color: "#ffca28" }} />
            Priority Announcements
          </Typography>
          <Divider sx={{ mb: 2, bgcolor: "rgba(255,255,255,0.3)" }} />
          <List>
            <ListItem sx={{ py: 0.5 }}>
              <ListItemText
                primary="📅 Deadline: Hackathon Registration – 2 days left"
                secondary="Register before Oct 8, 2025 • 11:59 PM"
                primaryTypographyProps={{ fontWeight: 500 }}
                secondaryTypographyProps={{ color: "rgba(255,255,255,0.8)" }}
              />
            </ListItem>
            <ListItem sx={{ py: 0.5 }}>
              <ListItemText
                primary="🎓 Exam Timetable Released"
                secondary="Mid-semester exams start from Oct 12, 2025"
                primaryTypographyProps={{ fontWeight: 500 }}
                secondaryTypographyProps={{ color: "rgba(255,255,255,0.8)" }}
              />
            </ListItem>
            <ListItem sx={{ py: 0.5 }}>
              <ListItemText
                primary="🏛 Campus Closed on Oct 10 (Festival)"
                secondary="Classes resume on Oct 11, 2025"
                primaryTypographyProps={{ fontWeight: 500 }}
                secondaryTypographyProps={{ color: "rgba(255,255,255,0.8)" }}
              />
            </ListItem>
          </List>
        </CardContent>
      </Card>

      {/* Section 2: Personalized Event Recommendations */}
      <Card
        sx={{
          mb: 3,
          borderRadius: 3,
          boxShadow: 4,
          "&:hover": { transform: "translateY(-3px)", boxShadow: 6, transition: "0.3s" },
        }}
      >
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
            <RecommendIcon sx={{ mr: 1, verticalAlign: "middle", color: "#4caf50" }} />
            Personalized Event Recommendations
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Card sx={{ bgcolor: "#f0f4ff", borderRadius: 2, minHeight: 140, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <CardContent>
                  <Typography variant="subtitle1" fontWeight={600}>
                    🤖 Robotics Workshop
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Learn Arduino & IoT with experts from CSE Dept.
                  </Typography>
                </CardContent>
                <Box sx={{ p: 1, textAlign: "center" }}>
                  <Button size="small" variant="contained" color="primary">
                    Register
                  </Button>
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ bgcolor: "#f0f4ff", borderRadius: 2, minHeight: 140, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <CardContent>
                  <Typography variant="subtitle1" fontWeight={600}>
                    💻 Code-A-Thon
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Competitive coding event for B.Tech (CSE) students.
                  </Typography>
                </CardContent>
                <Box sx={{ p: 1, textAlign: "center" }}>
                  <Button size="small" variant="contained" color="primary">
                    Join Now
                  </Button>
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ bgcolor: "#f0f4ff", borderRadius: 2, minHeight: 140, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <CardContent>
                  <Typography variant="subtitle1" fontWeight={600}>
                    🏏 Inter-Department Sports
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Tryouts open for Cricket, Football, and Badminton.
                  </Typography>
                </CardContent>
                <Box sx={{ p: 1, textAlign: "center" }}>
                  <Button size="small" variant="contained" color="primary">
                    View Details
                  </Button>
                </Box>
              </Card>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Section 3: Community & Club Updates */}
      <Card
        sx={{
          mb: 3,
          borderRadius: 3,
          boxShadow: 4,
          "&:hover": { transform: "translateY(-3px)", boxShadow: 6, transition: "0.3s" },
        }}
      >
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 1 }}>
            <GroupIcon sx={{ mr: 1, verticalAlign: "middle", color: "#f44336" }} />
            Community & Club Updates
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <List>
            <ListItem sx={{ py: 0.5 }}>
              <ListItemText
                primary="📸 Robotics Club posted new photos from 'TechFest 2025'"
                secondary="Check out the project showcase gallery."
                primaryTypographyProps={{ fontWeight: 500 }}
              />
            </ListItem>
            <ListItem sx={{ py: 0.5 }}>
              <ListItemText
                primary="🎤 Music Club – 'Voice of Vignan' event recap now live!"
                secondary="Watch highlights from last week's competition."
                primaryTypographyProps={{ fontWeight: 500 }}
              />
            </ListItem>
          </List>
        </CardContent>
      </Card>

      {/* Section 4: General Vignan News */}
      <Card
        sx={{
          mb: 3,
          borderRadius: 3,
          boxShadow: 4,
          "&:hover": { transform: "translateY(-3px)", boxShadow: 6, transition: "0.3s" },
        }}
      >
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 1 }}>
            <NewspaperIcon sx={{ mr: 1, verticalAlign: "middle", color: "#2196f3" }} />
            General Vignan News
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <List>
            <ListItem sx={{ py: 0.5 }}>
              <ListItemText
                primary="🏆 Vignan University ranked #3 in South India for Innovation"
                secondary="Awarded by AICTE Innovation Council 2025"
                primaryTypographyProps={{ fontWeight: 500 }}
              />
            </ListItem>
            <ListItem sx={{ py: 0.5 }}>
              <ListItemText
                primary="🧑‍🏫 Faculty Spotlight: Dr. Ramesh wins 'Best Researcher' Award"
                secondary="Recognized for contributions to AI in Education."
                primaryTypographyProps={{ fontWeight: 500 }}
              />
            </ListItem>
            <ListItem sx={{ py: 0.5 }}>
              <ListItemText
                primary="🎉 Vignan Vibes 2025 is coming soon!"
                secondary="Mark your calendars — March 15–17, 2025"
                primaryTypographyProps={{ fontWeight: 500 }}
              />
            </ListItem>
          </List>
        </CardContent>
      </Card>
    </Box>
  );
};

export default MyFeed;
