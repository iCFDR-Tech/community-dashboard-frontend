import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Avatar
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { devoteeAPI, getImageUrl } from '../services/api';
import PersonIcon from '@mui/icons-material/Person';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import GroupIcon from '@mui/icons-material/Group';
import ManIcon from '@mui/icons-material/Man';
import WomanIcon from '@mui/icons-material/Woman';
import { getCommunityTypeLabel, getGenderLabel, getRoleLabel, GENDER } from '../utils/enums';
import { useTheme } from '@mui/material/styles';

const Dashboard = () => {
  const { user, isMentor } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const [profileComplete, setProfileComplete] = useState(false);
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    checkProfileStatus();
  }, []);

  const checkProfileStatus = async () => {
    try {
      const response = await devoteeAPI.getProfile();
      if (response.success && response.data) {
        setProfileComplete(true);
        setProfileData(response.data);
      } else {
        setProfileComplete(false);
      }
    } catch (err) {
      setProfileComplete(false);
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Welcome Section */}
        <Paper sx={{ p: 4, mb: 4, background: theme.gradients.warmWelcome, color: 'white' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            {/* Profile Photo or Default Icon */}
            <Avatar
              src={getImageUrl(profileData?.photo_url)}
              alt={user?.name}
              sx={{
                width: { xs: 80, sm: 100 },
                height: { xs: 80, sm: 100 },
                bgcolor: 'rgba(255, 255, 255, 0.3)',
                border: '4px solid rgba(255, 255, 255, 0.5)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
              }}
            >
              {!profileData?.photo_url && (
                user?.gender_id === GENDER.FEMALE ? (
                  <WomanIcon sx={{ fontSize: { xs: 50, sm: 60 }, color: 'white' }} />
                ) : (
                  <ManIcon sx={{ fontSize: { xs: 50, sm: 60 }, color: 'white' }} />
                )
              )}
            </Avatar>

            {/* Welcome Text */}
            <Box sx={{ flex: 1 }}>
              <Typography variant="h3" component="h1" gutterBottom fontWeight={600} sx={{ fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3rem' } }}>
                Welcome, {user?.name}!
              </Typography>
              <Typography variant="h6" sx={{ fontSize: { xs: '0.9rem', sm: '1.25rem' } }}>
                {getCommunityTypeLabel(user?.community_type_id)} • {getGenderLabel(user?.gender_id)}
              </Typography>
              <Typography variant="body1" sx={{ mt: 2, opacity: 0.9, fontSize: { xs: '0.85rem', sm: '1rem' } }}>
                Hare Krishna! Welcome to your devotee dashboard. Manage your profile, view your spiritual journey, and stay connected with your community.
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Quick Actions */}
        <Typography variant="h4" gutterBottom fontWeight={600} sx={{ mb: 3 }}>
          Quick Actions
        </Typography>

        <Grid container spacing={3}>
          {/* Enter Full Details Card - Only show if profile not complete */}
          {!profileComplete && (
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <EditIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                    <Typography variant="h6" component="h2">
                      Enter Full Details
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Complete your profile with all required information including personal details, documents, and emergency contacts.
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    size="large"
                    variant="contained"
                    fullWidth
                    onClick={() => navigate('/enter-details')}
                  >
                    Complete Profile
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          )}

          {/* View Details Card */}
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <VisibilityIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                  <Typography variant="h6" component="h2">
                    View Details
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  View and update your complete profile information, including all personal and contact details.
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  size="large"
                  variant="outlined"
                  fullWidth
                  onClick={() => navigate('/view-details')}
                >
                  View Profile
                </Button>
              </CardActions>
            </Card>
          </Grid>

          {/* My Mentees Card (only for mentors) */}
          {isMentor && (
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <GroupIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                    <Typography variant="h6" component="h2">
                      My Mentees
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    View, manage, and support your mentees. Add new mentees and track their spiritual progress.
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    size="large"
                    variant="outlined"
                    fullWidth
                    onClick={() => navigate('/mentees')}
                  >
                    Manage Mentees
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          )}
        </Grid>

        {/* Profile Information Card */}
        <Box sx={{ mt: 4 }}>
          <Typography variant="h4" gutterBottom fontWeight={600} sx={{ mb: 3 }}>
            Profile Information
          </Typography>
          <Paper sx={{ p: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Email
                </Typography>
                <Typography variant="body1">{user?.email}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Gender
                </Typography>
                <Typography variant="body1">{getGenderLabel(user?.gender_id)}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Community Type
                </Typography>
                <Typography variant="body1">{getCommunityTypeLabel(user?.community_type_id)}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Role
                </Typography>
                <Typography variant="body1">{getRoleLabel(user?.role)}</Typography>
              </Grid>
            </Grid>
          </Paper>
        </Box>

        {/* Instructions - Only show if profile NOT complete */}
        {!profileComplete && (
          <Box sx={{ mt: 4 }}>
            <Paper sx={{ p: 3, backgroundColor: 'info.lighter' }}>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                📝 Next Steps
              </Typography>
              <Typography variant="body2" paragraph>
                1. Complete your full profile by clicking on "Enter Full Details"
              </Typography>
              <Typography variant="body2" paragraph>
                2. Upload required documents (photo, Aadhar, PAN if applicable)
              </Typography>
              <Typography variant="body2" paragraph>
                3. Keep your emergency contact information updated
              </Typography>
              <Typography variant="body2">
                4. Stay connected with your mentor and community programs
              </Typography>
            </Paper>
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default Dashboard;

