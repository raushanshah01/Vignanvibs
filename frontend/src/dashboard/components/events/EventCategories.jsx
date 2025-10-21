import React from 'react';
import { Box, Button, Stack } from '@mui/material';

const EventCategories = () => {
  const categories = ['Technical', 'Cultural', 'Sports', 'Workshops'];

  return (
    <Box sx={{ mb: 4,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
     }}>
      <Stack direction="row" spacing={2}>
        {categories.map((cat, index) => (
          <Button key={index} variant="outlined">{cat}</Button>
        ))}
      </Stack>
    </Box>
  );
};

export default EventCategories;
