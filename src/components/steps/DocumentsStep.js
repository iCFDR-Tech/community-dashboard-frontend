import React from 'react';
import { Grid, TextField, Button, Box, Typography, Avatar } from '@mui/material';
import { isAadharRequired, isPanRequired } from '../../utils/enums';
import { getImageUrl } from '../../services/api';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const DocumentsStep = ({ formData, handleChange, user }) => {
  const aadharRequired = isAadharRequired(user?.gender_id, user?.community_type_id);
  const panRequired = isPanRequired(user?.gender_id, user?.community_type_id);

  return (
    <Grid container spacing={3}>
      {/* Photo Upload */}
      <Grid item xs={12}>
        <Typography variant="subtitle1" gutterBottom>
          Profile Photo (Face should be clearly visible)
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            component="label"
            startIcon={<CloudUploadIcon />}
          >
            {formData.photo_url ? 'Change Photo' : 'Upload Photo'}
            <input
              type="file"
              name="photo"
              hidden
              accept="image/*"
              onChange={handleChange}
            />
          </Button>
          {formData.photo && (
            <Typography variant="body2" color="success.main" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <CheckCircleIcon fontSize="small" />
              New file selected: {formData.photo.name}
            </Typography>
          )}
          {!formData.photo && formData.photo_url && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar 
                src={getImageUrl(formData.photo_url)} 
                alt="Current photo"
                sx={{ width: 60, height: 60 }}
              />
              <Typography variant="body2" color="primary">
                Current photo uploaded ✓
              </Typography>
            </Box>
          )}
        </Box>
      </Grid>

      {/* Aadhar Section */}
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          Aadhar Details {!aadharRequired && '(Optional)'}
        </Typography>
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required={aadharRequired}
          label="Aadhar Number"
          name="aadhar_no"
          value={formData.aadhar_no}
          onChange={handleChange}
          placeholder="12 digit Aadhar number"
          inputProps={{ maxLength: 12 }}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <Button
          variant="outlined"
          component="label"
          startIcon={<CloudUploadIcon />}
        >
          {formData.aadhar_front_url ? 'Change Aadhar Front' : 'Upload Aadhar Front'}
          <input
            type="file"
            name="aadhar_front"
            hidden
            accept="image/*,application/pdf"
            onChange={handleChange}
          />
        </Button>
        {formData.aadhar_front && (
          <Typography variant="body2" color="success.main" sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <CheckCircleIcon fontSize="small" />
            New file: {formData.aadhar_front.name}
          </Typography>
        )}
        {!formData.aadhar_front && formData.aadhar_front_url && (
          <Typography variant="body2" color="primary" sx={{ mt: 1 }}>
            Current file uploaded ✓
          </Typography>
        )}
      </Grid>

      <Grid item xs={12} sm={6}>
        <Button
          variant="outlined"
          component="label"
          startIcon={<CloudUploadIcon />}
        >
          {formData.aadhar_back_url ? 'Change Aadhar Back' : 'Upload Aadhar Back'}
          <input
            type="file"
            name="aadhar_back"
            hidden
            accept="image/*,application/pdf"
            onChange={handleChange}
          />
        </Button>
        {formData.aadhar_back && (
          <Typography variant="body2" color="success.main" sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <CheckCircleIcon fontSize="small" />
            New file: {formData.aadhar_back.name}
          </Typography>
        )}
        {!formData.aadhar_back && formData.aadhar_back_url && (
          <Typography variant="body2" color="primary" sx={{ mt: 1 }}>
            Current file uploaded ✓
          </Typography>
        )}
      </Grid>

      {/* PAN Card Section */}
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          PAN Card Details {!panRequired && '(Optional)'}
        </Typography>
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          required={panRequired}
          label="PAN Card Number"
          name="pan_card_no"
          value={formData.pan_card_no}
          onChange={handleChange}
          placeholder="10 character PAN number"
          inputProps={{ maxLength: 10, style: { textTransform: 'uppercase' } }}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <Button
          variant="outlined"
          component="label"
          startIcon={<CloudUploadIcon />}
        >
          {formData.pan_card_front_url ? 'Change PAN Card' : 'Upload PAN Card Front'}
          <input
            type="file"
            name="pan_card_front"
            hidden
            accept="image/*,application/pdf"
            onChange={handleChange}
          />
        </Button>
        {formData.pan_card_front && (
          <Typography variant="body2" color="success.main" sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <CheckCircleIcon fontSize="small" />
            New file: {formData.pan_card_front.name}
          </Typography>
        )}
        {!formData.pan_card_front && formData.pan_card_front_url && (
          <Typography variant="body2" color="primary" sx={{ mt: 1 }}>
            Current file uploaded ✓
          </Typography>
        )}
      </Grid>
    </Grid>
  );
};

export default DocumentsStep;

