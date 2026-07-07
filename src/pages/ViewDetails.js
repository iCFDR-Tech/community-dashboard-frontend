import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  CircularProgress,
  Alert,
  Card,
  CardContent,
  Divider,
  Chip
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { devoteeAPI } from '../services/api';
import { formatDateForDisplay } from '../utils/validation';
import {
  getCommunityTypeLabel,
  getGenderLabel,
  getDevoteeTypeLabel,
  getTempleLabel
} from '../utils/enums';
import { useAuth } from '../context/AuthContext';
import EditIcon from '@mui/icons-material/Edit';
import PersonIcon from '@mui/icons-material/Person';
import HomeIcon from '@mui/icons-material/Home';
import DescriptionIcon from '@mui/icons-material/Description';
import WorkIcon from '@mui/icons-material/Work';
import ImageIcon from '@mui/icons-material/Image';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DownloadIcon from '@mui/icons-material/Download';

const ViewDetails = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await devoteeAPI.getProfile();
      if (response.success) {
        setProfile(response.data);
      } else {
        setError('Profile not found. Please complete your profile first.');
      }
    } catch (err) {
      setError(err.message || 'Failed to load profile');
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

  if (error || !profile) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          <Alert severity="warning" action={
            <Button color="inherit" size="small" onClick={() => navigate('/enter-details')}>
              Complete Profile
            </Button>
          }>
            {error || 'Profile not completed yet'}
          </Alert>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1" fontWeight={600}>
            My Profile
          </Typography>
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            onClick={() => navigate('/enter-details')}
          >
            Edit Profile
          </Button>
        </Box>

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
                  Full Legal Name
                </Typography>
                <Typography variant="body1">{profile.full_legal_name}</Typography>
              </Grid>
              {profile.initiated_name && (
                <Grid item xs={12} sm={6} md={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Initiated Name
                  </Typography>
                  <Typography variant="body1">{profile.initiated_name}</Typography>
                </Grid>
              )}
              {profile.diksha_guru_name && (
                <Grid item xs={12} sm={6} md={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Diksha Guru
                  </Typography>
                  <Typography variant="body1">{profile.diksha_guru_name}</Typography>
                </Grid>
              )}
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  Date of Birth
                </Typography>
                <Typography variant="body1">{formatDateForDisplay(profile.dob)}</Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  Gender
                </Typography>
                <Typography variant="body1">{getGenderLabel(user?.gender_id)}</Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  Community Type
                </Typography>
                <Chip label={getCommunityTypeLabel(user?.community_type_id)} color="primary" size="small" />
              </Grid>
              {profile.type && (
                <Grid item xs={12} sm={6} md={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Devotee Type
                  </Typography>
                  <Chip label={getDevoteeTypeLabel(profile.type)} color="secondary" size="small" />
                </Grid>
              )}
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  Temple
                </Typography>
                <Typography variant="body1">{getTempleLabel(user?.temple_id)}</Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Contact Info Card */}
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
                <Typography variant="body1">{profile.email}</Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  Contact Number
                </Typography>
                <Typography variant="body1">{profile.contact_no}</Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  WhatsApp Number
                </Typography>
                <Typography variant="body1">{profile.whatsapp_no}</Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Address Card */}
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
                  {profile.house_no}, {profile.street}
                  {profile.town_city && `, ${profile.town_city}`}
                </Typography>
                <Typography variant="body1">
                  {profile.district}, {profile.state}
                </Typography>
                <Typography variant="body1">
                  {profile.country} - {profile.pincode}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Documents Card */}
        {(profile.aadhar_no || profile.pan_card_no || profile.photo_url) && (
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <DescriptionIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" fontWeight={600}>
                  Documents
                </Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={3}>
                {/* Photo */}
                {profile.photo_url && (
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                      Profile Photo
                    </Typography>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<ImageIcon />}
                      href={`http://localhost:5000${profile.photo_url}`}
                      target="_blank"
                      sx={{ mr: 1 }}
                    >
                      View Photo
                    </Button>
                  </Grid>
                )}

                {/* Aadhar */}
                {profile.aadhar_no && (
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Aadhar Number
                    </Typography>
                    <Typography variant="body1" gutterBottom>{profile.aadhar_no}</Typography>
                    <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                      {profile.aadhar_front_url && (
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<PictureAsPdfIcon />}
                          href={`http://localhost:5000${profile.aadhar_front_url}`}
                          target="_blank"
                        >
                          Front
                        </Button>
                      )}
                      {profile.aadhar_back_url && (
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<PictureAsPdfIcon />}
                          href={`http://localhost:5000${profile.aadhar_back_url}`}
                          target="_blank"
                        >
                          Back
                        </Button>
                      )}
                    </Box>
                  </Grid>
                )}

                {/* PAN Card */}
                {profile.pan_card_no && (
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      PAN Card Number
                    </Typography>
                    <Typography variant="body1" gutterBottom>{profile.pan_card_no}</Typography>
                    {profile.pan_card_front_url && (
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<PictureAsPdfIcon />}
                        href={`http://localhost:5000${profile.pan_card_front_url}`}
                        target="_blank"
                        sx={{ mt: 1 }}
                      >
                        View Document
                      </Button>
                    )}
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
        )}

        {/* Professional Info Card */}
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
              {profile.occupation && (
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Occupation
                  </Typography>
                  <Typography variant="body1">{profile.occupation}</Typography>
                </Grid>
              )}
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Education Background
                </Typography>
                <Typography variant="body1" sx={{ textTransform: 'capitalize' }}>
                  {profile.education_background}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Emergency Contact Card */}
        {profile.emergency_contact_details && (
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
                    {JSON.parse(profile.emergency_contact_details).name}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Phone Number
                  </Typography>
                  <Typography variant="body1">
                    {JSON.parse(profile.emergency_contact_details).phone_no}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Relationship
                  </Typography>
                  <Typography variant="body1">
                    {JSON.parse(profile.emergency_contact_details).relationship}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )}
      </Box>
    </Container>
  );
};

export default ViewDetails;

