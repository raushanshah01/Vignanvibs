// src/dashboard/components/Profile/ProfileHeader.jsx (FINAL AND CORRECTED CODE)
import React, { useState } from "react";
import {
  Avatar,
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  LinearProgress,
  Chip,
  Button,
  TextField,
  Snackbar,
  Alert,
} from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';


const ProfileHeader = ({ initialData, setUser }) => {
  const mergedInitialData = {
    ...initialData,
    
    // Static/Local fields (not meant to be synced to DB):
    clubs: initialData.clubs || "NCC, Coding Club",
    profileCompletion: initialData.profileCompletion || 85,
  };
  
  const [userData, setUserData] = useState(mergedInitialData);
  const [editedData, setEditedData] = useState(mergedInitialData);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // 1. Handle input changes in the edit form
  const handleChange = (e) => {
    setEditedData({ ...editedData, [e.target.name]: e.target.value });
  };

  // 2. Handle saving the changes to the database
  const handleSave = async () => {
    setLoading(true);

    const token = userData.token;
    
    // Send ALL editable fields to the backend
    const fieldsToUpdate = {
        name: editedData.name,
        phone: editedData.phone,
        course: editedData.course,
        department: editedData.department,
        semester: editedData.semester, 
        cgpa: editedData.cgpa, 
    };
    
    try {
      const response = await fetch("http://localhost:5000/api/users/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(fieldsToUpdate),
      });

      const data = await response.json();

      if (response.ok) {
        // Merge DB response with static fields and update state
        const updatedUser = {
            ...data.user,
            clubs: userData.clubs,
            profileCompletion: userData.profileCompletion,
        };
        
        setUserData(updatedUser);
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        setIsEditing(false); 
        setSnackbar({ open: true, message: "Profile updated successfully!", severity: 'success' });
      } else {
        setEditedData(userData); 
        setSnackbar({ open: true, message: data.message || "Failed to update profile.", severity: 'error' });
      }
    } catch (error) {
      console.error('Save error:', error);
      setSnackbar({ open: true, message: "Server connection error.", severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // 3. Handle cancel/edit toggle
  const handleToggleEdit = () => {
    if (isEditing) {
      setEditedData(userData);
    }
    setIsEditing(!isEditing);
  };
  
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };


  // Helper function to dynamically display chips (or keep blank if no data)
  const getChipLabel = (prefix, value) => (value ? `${prefix}: ${value}` : null);


  return (
    <Paper
      elevation={8}
      sx={{
        p: 3,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "linear-gradient(135deg, #004aad 0%, #007bff 100%)",
        color: "white",
        mt: 1,
        borderRadius: 4,
        flexWrap: { xs: "wrap", sm: "nowrap" },
        boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
        transition: "transform 0.3s",
        "&:hover": { transform: "translateY(-3px)" },
      }}
    >
      {/* Left side: Avatar + Name + Extra info */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 3, ml: 3 }}>
          <Avatar
            src="https://via.placeholder.com/100" 
            sx={{
              width: 100,
              height: 100,
              border: "4px solid white",
              boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
            }}
          />
          <Box>
            {/* 1. Name Edit */}
            {isEditing ? (
              <TextField
                name="name"
                value={editedData.name || ""}
                onChange={handleChange}
                label="Full Name"
                variant="filled"
                size="small"
                sx={{ bgcolor: "rgba(255,255,255,0.9)", borderRadius: 1 }}
              />
            ) : (
              <Typography variant="h5" fontWeight={700}>
                {userData.name || "N/A"}
              </Typography>
            )}
            
            {/* Registration No. and Department Edit */}
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              Reg. ID: {userData.registrationNo || "N/A"} | 
              {isEditing ? (
                  <TextField
                    name="department"
                    value={editedData.department || ""}
                    onChange={handleChange}
                    label="Dept."
                    variant="filled"
                    size="small"
                    sx={{ width: 100, ml: 1, bgcolor: "rgba(255,255,255,0.9)", borderRadius: 1 }}
                  />
              ) : (
                  <span>{userData.department || "Department N/A"}</span>
              )}
            </Typography>
          </Box>
        </Box>

        {/* Extra Info Row (Chips) - Displays database values for Semester and CGPA */}
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mt: 1, ml: 3 }}>
          {/* 2. Semester Edit Chip */}
          {isEditing ? (
             <TextField
                name="semester"
                value={editedData.semester || ""}
                onChange={handleChange}
                label="Semester"
                variant="filled"
                size="small"
                sx={{ width: 100, bgcolor: "rgba(255,255,255,0.9)", borderRadius: 1 }}
              />
          ) : (
            <Chip 
              label={getChipLabel("Semester", userData.semester) || "Semester: Add"}
              color="secondary" 
              size="small"
              sx={{ opacity: userData.semester ? 1 : 0.7 }}
            />
          )}
          
          {/* 3. CGPA Edit Chip */}
          {isEditing ? (
             <TextField
                name="cgpa"
                value={editedData.cgpa || ""}
                onChange={handleChange}
                label="CGPA"
                variant="filled"
                size="small"
                sx={{ width: 100, bgcolor: "rgba(255,255,255,0.9)", borderRadius: 1 }}
              />
          ) : (
            <Chip 
              label={getChipLabel("CGPA", userData.cgpa) || "CGPA: Add"}
              color="success" 
              size="small"
              sx={{ opacity: userData.cgpa ? 1 : 0.7 }}
            />
          )}
          
          {getChipLabel("Clubs", userData.clubs) && (
            <Chip label={getChipLabel("Clubs", userData.clubs)} color="info" size="small" />
          )}
          <Chip label="Top Performer" color="warning" size="small" />
        </Box>

        {/* Profile Completion - Static Placeholder */}
        <Box sx={{ mt: 1, width: { xs: "100%", sm: 250 }, ml: 3 }}>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            Profile Completion
          </Typography>
          <LinearProgress
            variant="determinate"
            value={userData.profileCompletion}
            sx={{
              height: 8,
              borderRadius: 5,
              bgcolor: "rgba(255,255,255,0.3)",
              "& .MuiLinearProgress-bar": { bgcolor: "#fff" },
            }}
          />
        </Box>
      </Box>

      {/* Right side: Personal Info + Edit/Save Button */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          mt: { xs: 3, sm: 0 },
          minWidth: 240,
          gap: 2,
        }}
      >
        <Paper
          elevation={6}
          sx={{
            p: 2.5,
            bgcolor: "rgba(255,255,255,0.15)",
            borderRadius: 3,
            backdropFilter: "blur(8px)",
            width: "100%",
            color: "white",
            transition: "transform 0.3s, box-shadow 0.3s",
            "&:hover": {
              transform: "translateY(-3px)",
              boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
            },
          }}
        >
          <List dense>
            {/* Course */}
            <ProfileListItem
              primary="Course"
              name="course"
              value={userData.course}
              editedValue={editedData.course}
              isEditing={isEditing}
              handleChange={handleChange}
              placeholder="B.Tech - Major"
            />
            <Divider sx={{ bgcolor: "rgba(255,255,255,0.4)" }} />

            {/* Email (Read-only from backend model) */}
            <ListItem disablePadding sx={{ py: 0.7 }}>
              <ListItemText
                primary="Email"
                secondary={userData.email || "N/A"}
                primaryTypographyProps={{ fontWeight: 600, color: "white" }}
                secondaryTypographyProps={{ color: "rgba(255,255,255,0.85)" }}
              />
            </ListItem>
            <Divider sx={{ bgcolor: "rgba(255,255,255,0.4)" }} />

            {/* Phone */}
            <ProfileListItem
              primary="Phone"
              name="phone"
              value={userData.phone}
              editedValue={editedData.phone}
              isEditing={isEditing}
              handleChange={handleChange}
              placeholder="+91 XXXX XXXX"
            />
          </List>
        </Paper>

        {/* Centered Edit/Save Button */}
        <Button
          variant="contained"
          color={isEditing ? "success" : "secondary"}
          onClick={isEditing ? handleSave : handleToggleEdit}
          disabled={loading}
          startIcon={isEditing ? <SaveIcon /> : <EditIcon />}
          sx={{
            mt: 2,
            fontWeight: 600,
            textTransform: "none",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            "&:hover": { boxShadow: "0 6px 20px rgba(0,0,0,0.3)" },
          }}
        >
          {loading ? "Saving..." : isEditing ? "Save Changes" : "Edit Profile"}
        </Button>
        {isEditing && (
          <Button
            variant="outlined"
            color="inherit"
            onClick={handleToggleEdit}
            disabled={loading}
            startIcon={<CancelIcon />}
            sx={{
              fontWeight: 600,
              textTransform: "none",
              color: "white",
              borderColor: "rgba(255,255,255,0.7)",
              "&:hover": { borderColor: "white", bgcolor: "rgba(255,255,255,0.1)" },
            }}
          >
            Cancel
          </Button>
        )}
      </Box>
      
      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Paper>
  );
};

// Reusable component for displaying/editing a single list item
const ProfileListItem = ({ primary, name, value, editedValue, isEditing, handleChange, placeholder }) => (
  <ListItem disablePadding sx={{ py: 0.7 }}>
    {isEditing ? (
      <TextField
        name={name}
        value={editedValue || ""}
        onChange={handleChange}
        label={primary}
        placeholder={placeholder}
        variant="filled"
        fullWidth
        size="small"
        sx={{ bgcolor: "rgba(255,255,255,0.9)", borderRadius: 1 }}
      />
    ) : (
      <ListItemText
        primary={primary}
        secondary={value || "Click 'Edit Profile' to add"}
        primaryTypographyProps={{ fontWeight: 600, color: "white" }}
        secondaryTypographyProps={{ color: "rgba(255,255,255,0.85)" }}
      />
    )}
  </ListItem>
);

export default ProfileHeader;