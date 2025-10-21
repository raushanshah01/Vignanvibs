import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { Link, useNavigate } from 'react-router-dom'; // <- Import Link


const Register = () => {
  const [form, setForm] = useState({
    name: '',
    regNumber: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
    const navigate = useNavigate(); // <-- initialize here


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (form.password !== form.confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        registrationNo: form.regNumber, // <-- match backend field
        email: form.email,
        password: form.password,
        confirmPassword: form.confirmPassword,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      navigate('/login', { state: { message: "Registration successful! Please log in." }
      });
    } else {
      alert(data.message || "Error registering user");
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

      {/* Registration Card */}
      <Paper
        elevation={6}
        sx={{
          p: { xs: 4, md: 6 },
          borderRadius: 4,
          maxWidth: 450,
          width: '100%',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <PersonAddIcon sx={{ fontSize: 60, color: '#ec4899', mb: 1 }} />
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
            Register
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Create your VignanVibes account
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
            required
          />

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
            label="Email"
            type="email"
            name="email"
            value={form.email}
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

          <TextField
            fullWidth
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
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
              bgcolor: '#ec4899',
              '&:hover': { bgcolor: '#db2777' },
              fontWeight: 'bold',
            }}
          >
            Register
          </Button>
        </form>

        <Typography variant="body2" sx={{ textAlign: 'center', mt: 2 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <Button variant="text" sx={{ color: '#4f46e5', fontWeight: 'bold' }}>
              Login
            </Button>
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Register;
