import React from 'react';
import { Grid, TextField, MenuItem, Typography } from '@mui/material';
import { EDUCATION_OPTIONS, COMMUNITY_TYPE, isOccupationRequired } from '../../utils/enums';

const ProfessionalInfoStep = ({ formData, handleChange, user }) => {
  const occupationRequired = isOccupationRequired(user?.community_type_id);

  return (
    <Grid container spacing={3}>
      {/* Occupation */}
      {user?.community_type_id !== COMMUNITY_TYPE.KIDS_TEENS && (
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required={occupationRequired}
            label="Occupation"
            name="occupation"
            value={formData.occupation}
            onChange={handleChange}
          />
        </Grid>
      )}

      {/* Education Background */}
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          select
          label="Education Background"
          name="education_background"
          value={formData.education_background}
          onChange={handleChange}
        >
          {EDUCATION_OPTIONS.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      </Grid>

      {/* Emergency Contact */}
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
          Emergency Contact Details
        </Typography>
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="Emergency Contact Name"
          name="emergency_contact_name"
          value={formData.emergency_contact_name}
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="Emergency Contact Phone"
          name="emergency_contact_phone"
          value={formData.emergency_contact_phone}
          onChange={handleChange}
          placeholder="10 digit mobile number"
          inputProps={{ maxLength: 10 }}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="Relationship"
          name="emergency_contact_relationship"
          value={formData.emergency_contact_relationship}
          onChange={handleChange}
          placeholder="e.g., Father, Mother, Spouse"
        />
      </Grid>
    </Grid>
  );
};

export default ProfessionalInfoStep;

