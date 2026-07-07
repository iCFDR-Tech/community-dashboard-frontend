import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Button,
  CircularProgress,
  Alert,
  Grid,
  Card,
  CardContent,
  Divider,
  Chip
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { mentorAPI } from '../services/api';
import { formatDateForDisplay } from '../utils/validation';
import {
  getCommunityTypeLabel,
  getGenderLabel,
  getDevoteeTypeLabel,
  getTempleLabel
} from '../utils/enums';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import PersonIcon from '@mui/icons-material/Person';
import HomeIcon from '@mui/icons-material/Home';
import WorkIcon from '@mui/icons-material/Work';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const MenteeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mentee, setMentee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMenteeDetails();
  }, [id]);

  const fetchMenteeDetails = async () => {
    try {
      setLoading(true);
      const response = await mentorAPI.getMenteeDetails(id);
      if (response.success) {
        setMentee(response.data);
      } else {
        setError('Mentee not found');
      }
    } catch (err) {
      setError(err.message || 'Failed to load mentee details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 8, display: 'flex', justifyContent: 'center' }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error || !mentee) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          <Alert severity="error">{error || 'Mentee not found'}</Alert>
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

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate('/mentees')}
            >
              Back
            </Button>
            <Typography variant="h4" component="h1" fontWeight={600}>
              Mentee Details
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            onClick={() => navigate(`/mentees/edit-basics/${id}`)}
          >
            Edit Basic Details
          </Button>
        </Box>

        {/* Profile Completion Status */}
        {mentee.profile_completed ? (
          <Alert severity="success" icon={<CheckCircleIcon />} sx={{ mb: 3 }}>
            <Typography variant="body1">
              <strong>Profile Complete</strong> - This mentee has filled in all required information.
            </Typography>
          </Alert>
        ) : (
          <Alert severity="warning" icon={<CancelIcon />} sx={{ mb: 3 }}>
            <Typography variant="body1" gutterBottom>
              <strong>Profile Incomplete</strong> - This mentee needs to complete their full profile.
            </Typography>
            <Typography variant="body2">
              They should fill in their complete profile including address, documents, professional information, and emergency contact details.
            </Typography>
          </Alert>
        )}

        {/* Basic Info Card */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <PersonIcon sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="h6" fontWeight={600}>
                Personal Information
              </Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  Name
                </Typography>
                <Typography variant="body1">{mentee.name}</Typography>
              </Grid>
              {mentee.full_legal_name && (
                <Grid item xs={12} sm={6} md={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Full Legal Name
                  </Typography>
                  <Typography variant="body1">{mentee.full_legal_name}</Typography>
                </Grid>
              )}
              {mentee.initiated_name && (
                <Grid item xs={12} sm={6} md={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Initiated Name
                  </Typography>
                  <Typography variant="body1">{mentee.initiated_name}</Typography>
                </Grid>
              )}
              {mentee.diksha_guru_name && (
                <Grid item xs={12} sm={6} md={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Diksha Guru
                  </Typography>
                  <Typography variant="body1">{mentee.diksha_guru_name}</Typography>
                </Grid>
              )}
              {mentee.dob && (
                <Grid item xs={12} sm={6} md={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Date of Birth
                  </Typography>
                  <Typography variant="body1">{formatDateForDisplay(mentee.dob)}</Typography>
                </Grid>
              )}
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  Gender
                </Typography>
                <Typography variant="body1">{getGenderLabel(mentee.gender_id)}</Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  Community Type
                </Typography>
                <Chip label={getCommunityTypeLabel(mentee.community_type_id)} color="primary" size="small" />
              </Grid>
              {mentee.type && (
                <Grid item xs={12} sm={6} md={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Devotee Type
                  </Typography>
                  <Chip label={getDevoteeTypeLabel(mentee.type)} color="secondary" size="small" />
                </Grid>
              )}
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  Temple
                </Typography>
                <Typography variant="body1">{getTempleLabel(mentee.temple_id)}</Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Contact Info Card */}
        {(mentee.email || mentee.contact_no || mentee.whatsapp_no) && (
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Contact Information
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Email
                  </Typography>
                  <Typography variant="body1">{mentee.email || mentee.devotee_email}</Typography>
                </Grid>
                {mentee.contact_no && (
                  <Grid item xs={12} sm={6} md={4}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Contact Number
                    </Typography>
                    <Typography variant="body1">{mentee.contact_no}</Typography>
                  </Grid>
                )}
                {mentee.whatsapp_no && (
                  <Grid item xs={12} sm={6} md={4}>
                    <Typography variant="subtitle2" color="text.secondary">
                      WhatsApp Number
                    </Typography>
                    <Typography variant="body1">{mentee.whatsapp_no}</Typography>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
        )}

        {/* Address Card */}
        {mentee.house_no && (
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <HomeIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" fontWeight={600}>
                  Address
                </Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="body1">
                    {mentee.house_no}, {mentee.street}
                    {mentee.town_city && `, ${mentee.town_city}`}
                  </Typography>
                  <Typography variant="body1">
                    {mentee.district}, {mentee.state}
                  </Typography>
                  <Typography variant="body1">
                    {mentee.country} - {mentee.pincode}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )}

        {/* Professional Info Card */}
        {(mentee.occupation || mentee.education_background) && (
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <WorkIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" fontWeight={600}>
                  Professional Information
                </Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                {mentee.occupation && (
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Occupation
                    </Typography>
                    <Typography variant="body1">{mentee.occupation}</Typography>
                  </Grid>
                )}
                {mentee.education_background && (
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Education Background
                    </Typography>
                    <Typography variant="body1" sx={{ textTransform: 'capitalize' }}>
                      {mentee.education_background}
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
        )}

        {/* Emergency Contact Card */}
        {mentee.emergency_contact_details && (
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Emergency Contact
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Name
                  </Typography>
                  <Typography variant="body1">
                    {typeof mentee.emergency_contact_details === 'string' 
                      ? JSON.parse(mentee.emergency_contact_details).name
                      : mentee.emergency_contact_details.name}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Phone Number
                  </Typography>
                  <Typography variant="body1">
                    {typeof mentee.emergency_contact_details === 'string' 
                      ? JSON.parse(mentee.emergency_contact_details).phone_no
                      : mentee.emergency_contact_details.phone_no}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Relationship
                  </Typography>
                  <Typography variant="body1">
                    {typeof mentee.emergency_contact_details === 'string' 
                      ? JSON.parse(mentee.emergency_contact_details).relationship
                      : mentee.emergency_contact_details.relationship}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )}

        {/* Note if profile incomplete */}
        {!mentee.full_legal_name && (
          <Alert severity="info" sx={{ mt: 3 }}>
            This mentee hasn't completed their full profile yet. You can help them complete it by clicking "Edit Profile".
          </Alert>
        )}
      </Box>
    </Container>
  );
};

export default MenteeDetails;

