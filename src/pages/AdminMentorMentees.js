import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Avatar,
  Chip,
  Button,
  CircularProgress,
  Alert,
  IconButton,
  Tooltip,
  Paper
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { adminAPI, getImageUrl } from '../services/api';
import { getCommunityTypeLabel, getDevoteeTypeLabel, getGenderLabel } from '../utils/enums';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonIcon from '@mui/icons-material/Person';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const AdminMentorMentees = () => {
  const navigate = useNavigate();
  const { mentorId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadMentees();
  }, [mentorId]);

  const loadMentees = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getMentorMentees(mentorId);
      if (response.success) {
        setData(response.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load mentees');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Loading mentees...</Typography>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          <Alert severity="error">{error}</Alert>
          <Button onClick={() => navigate('/admin/mentors')} sx={{ mt: 2 }}>
            Back to Mentors
          </Button>
        </Box>
      </Container>
    );
  }

  const mentor = data?.mentor;
  const mentees = data?.mentees || [];

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <IconButton onClick={() => navigate('/admin/mentors')} sx={{ mr: 2 }}>
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h4" component="h1" fontWeight={600}>
              Mentees of {mentor?.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {mentees.length} mentee{mentees.length !== 1 ? 's' : ''} found
            </Typography>
          </Box>
        </Box>

        {/* Mentor Info Card */}
        <Paper sx={{ p: 3, mb: 3, background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)', color: 'white' }}>
          <Typography variant="h6" gutterBottom>
            Mentor: {mentor?.name}
          </Typography>
          <Button
            variant="outlined"
            sx={{ color: 'white', borderColor: 'white', mt: 1 }}
            onClick={() => navigate(`/admin/users/${mentorId}`)}
          >
            View Mentor Details
          </Button>
        </Paper>

        {mentees.length === 0 ? (
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 8 }}>
              <PersonIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                No mentees assigned to this mentor yet
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {mentees.map((mentee) => (
              <Grid item xs={12} md={6} key={mentee.id}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                      <Avatar
                        src={getImageUrl(mentee.photo_url)}
                        alt={mentee.name}
                        sx={{ width: 60, height: 60, mr: 2 }}
                      >
                        {mentee.name?.[0]}
                      </Avatar>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" component="div">
                          {mentee.full_legal_name || mentee.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {mentee.email}
                        </Typography>
                        <Box sx={{ mt: 1, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                          <Chip
                            label={getGenderLabel(mentee.gender_id)}
                            size="small"
                            variant="outlined"
                          />
                          <Chip
                            label={getCommunityTypeLabel(mentee.community_type_id)}
                            size="small"
                            variant="outlined"
                            color="primary"
                          />
                          {mentee.type && (
                            <Chip
                              label={getDevoteeTypeLabel(mentee.type)}
                              size="small"
                              variant="outlined"
                              color="secondary"
                            />
                          )}
                        </Box>
                      </Box>
                      <Tooltip title={mentee.profile_completed ? 'Profile Completed' : 'Profile Incomplete'}>
                        {mentee.profile_completed ? (
                          <CheckCircleIcon color="success" />
                        ) : (
                          <CancelIcon color="error" />
                        )}
                      </Tooltip>
                    </Box>

                    {mentee.contact_no && (
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        📞 {mentee.contact_no}
                      </Typography>
                    )}

                    <Box sx={{ mt: 2 }}>
                      <Button
                        variant="contained"
                        size="small"
                        fullWidth
                        onClick={() => navigate(`/admin/users/${mentee.id}`)}
                      >
                        View Full Details
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Container>
  );
};

export default AdminMentorMentees;

