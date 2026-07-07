import React from 'react';
import { Grid, TextField, MenuItem } from '@mui/material';
import { DEVOTEE_TYPE_OPTIONS } from '../../utils/enums';
import { isDevoteeTypeApplicable } from '../../utils/enums';

const PersonalInfoStep = ({ formData, handleChange, dikshaGurus, user }) => {
  const showDevoteeType = isDevoteeTypeApplicable(user?.gender_id, user?.community_type_id);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="Full Legal Name"
          name="full_legal_name"
          value={formData.full_legal_name}
          onChange={handleChange}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Initiated Name (if any)"
          name="initiated_name"
          value={formData.initiated_name}
          onChange={handleChange}
        />
      </Grid>

      {showDevoteeType && (
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            select
            label="Devotee Type"
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            {DEVOTEE_TYPE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      )}

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          select
          label="Official/Aspiring Diksha Guru"
          name="diksha_guru_id"
          value={formData.diksha_guru_id}
          onChange={handleChange}
        >
          {dikshaGurus.map((guru) => (
            <MenuItem key={guru.id} value={guru.id}>
              {guru.name}
            </MenuItem>
          ))}
        </TextField>
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="Date of Birth"
          name="dob"
          type="date"
          value={formData.dob}
          onChange={handleChange}
          InputLabelProps={{
            shrink: true,
          }}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="Contact Number"
          name="contact_no"
          value={formData.contact_no}
          onChange={handleChange}
          placeholder="10 digit mobile number"
          inputProps={{ maxLength: 10 }}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="WhatsApp Number"
          name="whatsapp_no"
          value={formData.whatsapp_no}
          onChange={handleChange}
          placeholder="10 digit mobile number"
          inputProps={{ maxLength: 10 }}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
        />
      </Grid>
    </Grid>
  );
};

export default PersonalInfoStep;

