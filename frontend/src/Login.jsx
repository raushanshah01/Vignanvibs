import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import { Link, useNavigate } from 'react-router-dom';

const Login = ({ setUser }) => { // <- pass setUser from App.js or parent
  const [form, setForm] = useState({ regNumber: '', password: '' }); // <- added password
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          registrationNo: form.regNumber, // backend expects registrationNo
          password: form.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Save user data in localStorage and app state
        localStorage.setItem('user', JSON.stringify(data.user));
        if (setUser) setUser(data.user); // <- optional, only if setUser passed
        // Redirect to dashboard after successful login
        navigate("/dashboard"); 
      } else {
        alert(data.message || "Invalid registration number or password");
      }
    } catch (error) {
      console.error(error);
      alert("Server error. Try again later.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        px: 2,
        backgroundImage: "url('/images/bg_home.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          bgcolor: 'rgba(0,0,0,0.5)',
          zIndex: 1,
        }}
      />

      {/* Login Card */}
      <Paper
        elevation={6}
        sx={{
          p: { xs: 4, md: 6 },
          borderRadius: 4,
          maxWidth: 400,
          width: '100%',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <LockOpenIcon sx={{ fontSize: 60, color: '#4f46e5', mb: 1 }} />
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
            Login
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Access your VignanVibes account
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="University Registration Number"
            name="regNumber"
            value={form.regNumber}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
            required
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
            required
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              py: 1.5,
              bgcolor: '#4f46e5',
              '&:hover': { bgcolor: '#4338ca' },
              fontWeight: 'bold',
            }}
          >
            Login
          </Button>
        </form>

        <Typography variant="body2" sx={{ textAlign: 'center', mt: 2 }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ textDecoration: 'none' }}>
            <Button variant="text" sx={{ color: '#ec4899', fontWeight: 'bold' }}>
              Register
            </Button>
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
