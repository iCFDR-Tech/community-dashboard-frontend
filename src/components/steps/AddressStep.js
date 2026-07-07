import React from 'react';
import { Grid, TextField } from '@mui/material';

const AddressStep = ({ formData, handleChange }) => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="House No."
          name="house_no"
          value={formData.house_no}
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="Street"
          name="street"
          value={formData.street}
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Town/City"
          name="town_city"
          value={formData.town_city}
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="District"
          name="district"
          value={formData.district}
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="State"
          name="state"
          value={formData.state}
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="Country"
          name="country"
          value={formData.country}
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="Pincode"
          name="pincode"
          value={formData.pincode}
          onChange={handleChange}
          placeholder="6 digit pincode"
          inputProps={{ maxLength: 6 }}
        />
      </Grid>
    </Grid>
  );
};

export default AddressStep;

