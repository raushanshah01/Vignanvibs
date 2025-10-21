import React from "react";
import { Card, CardContent, Typography, Chip, Stack } from "@mui/material";

const Achievements = () => (
  <Card elevation={3} sx={{ borderRadius: 3 }}>
    <CardContent>
      <Typography variant="h6" gutterBottom fontWeight={600}>
        Achievements & Certificates
      </Typography>
      <Stack spacing={1}>
        <Chip label="Hackathon Winner" color="success" />
        <Chip label="NCC Cadet Certificate" color="primary" />
        <Chip label="LinkedIn Verified Skill: ReactJS" color="info" />
      </Stack>
    </CardContent>
  </Card>
);

export default Achievements;
