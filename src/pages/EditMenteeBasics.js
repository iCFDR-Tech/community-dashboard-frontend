import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  TextField,
  MenuItem,
  Alert,
  CircularProgress
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { mentorAPI, devoteeAPI } from '../services/api';
import { COMMUNITY_TYPE, DEVOTEE_TYPE_OPTIONS } from '../utils/enums';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SaveIcon from '@mui/icons-material/Save';

const EditMenteeBasics = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mentee, setMentee] = useState(null);
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    center_id: '',
    temple_id: '',
    type: ''
  });

  const TEMPLE_OPTIONS = [
    { value: 1, label: 'ISKCON Prayagraj' },
    { value: 2, label: 'ISKCON Varanasi' },
    { value: 3, label: 'Other' }
  ];

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch mentee details
      const menteeResponse = await mentorAPI.getMenteeDetails(id);
      if (menteeResponse.success) {
        const data = menteeResponse.data;
        setMentee(data);
        setFormData({
          center_id: data.center_id || '',
          temple_id: data.temple_id || '',
          type: data.type || ''
        });
      }

      // Fetch centers
      const centersResponse = await devoteeAPI.getCenters();
      if (centersResponse.success) {
        setCenters(centersResponse.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load mentee details');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      // Update only center, temple, and type through devotee table
      const response = await mentorAPI.updateMenteeBasics(id, formData);
      
      if (response.success) {
        setSuccess('Mentee details updated successfully!');
        setTimeout(() => {
          navigate(`/mentees/${id}`);
        }, 1500);
      }
    } catch (err) {
      setError(err.message || 'Failed to update mentee details');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md">
        <Box sx={{ py: 8, display: 'flex', justifyContent: 'center' }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (!mentee) {
    return (
      <Container maxWidth="md">
        <Box sx={{ py: 4 }}>
          <Alert severity="error">Mentee not found</Alert>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/mentees')}
            sx={{ mt: 2 }}
          >
            Back to Mentees
          </Button>
        </Box>
      </Container>
    );
  }

  const showTypeField = mentee.community_type_id === COMMUNITY_TYPE.VOICE;

  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(`/mentees/${id}`)}
          >
            Back
          </Button>
          <Typography variant="h4" component="h1" fontWeight={600}>
            Edit Mentee Basic Details
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Editing: <strong>{mentee.name}</strong>
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <Paper sx={{ p: 4 }}>
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  select
                  required
                  label="Center"
                  name="center_id"
                  value={formData.center_id}
                  onChange={handleChange}
                >
                  {centers.map((center) => (
                    <MenuItem key={center.id} value={center.id}>
                      {center.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  select
                  required
                  label="Temple"
                  name="temple_id"
                  value={formData.temple_id}
                  onChange={handleChange}
                >
                  {TEMPLE_OPTIONS.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              {showTypeField && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    select
                    label="Devotee Type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    helperText="Only applicable for VOICE devotees"
                  >
                    <MenuItem value="">
                      <em>Not Selected</em>
                    </MenuItem>
                    {DEVOTEE_TYPE_OPTIONS.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
              )}
            </Grid>

            <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
              <Button
                variant="outlined"
                onClick={() => navigate(`/mentees/${id}`)}
                disabled={saving}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
                disabled={saving}
              >
                {saving ? <CircularProgress size={24} /> : 'Save Changes'}
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default EditMenteeBasics;

