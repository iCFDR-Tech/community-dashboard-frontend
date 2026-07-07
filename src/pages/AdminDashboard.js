import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  CircularProgress,
  Alert,
  Avatar,
  Paper
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { adminAPI, devoteeAPI, getImageUrl } from '../services/api';
import PeopleIcon from '@mui/icons-material/People';
import GroupIcon from '@mui/icons-material/Group';
import PersonAddDisabledIcon from '@mui/icons-material/PersonAddDisabled';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import ManIcon from '@mui/icons-material/Man';
import WomanIcon from '@mui/icons-material/Woman';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { GENDER } from '../utils/enums';
import { useTheme } from '@mui/material/styles';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const theme = useTheme();
  const [stats, setStats] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [statsResponse, profileResponse] = await Promise.all([
        adminAPI.getStats(),
        devoteeAPI.getProfile().catch(() => ({ success: false }))
      ]);
      
      if (statsResponse.success) {
        setStats(statsResponse.data);
      }
      if (profileResponse.success && profileResponse.data) {
        setProfileData(profileResponse.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Loading dashboard...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Welcome Section */}
        <Paper sx={{ p: 4, mb: 4, background: theme.gradients.saffron, color: 'white' }}>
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
                ) : user?.gender_id === GENDER.MALE ? (
                  <ManIcon sx={{ fontSize: { xs: 50, sm: 60 }, color: 'white' }} />
                ) : (
                  <AdminPanelSettingsIcon sx={{ fontSize: { xs: 50, sm: 60 }, color: 'white' }} />
                )
              )}
            </Avatar>

            {/* Welcome Text */}
            <Box sx={{ flex: 1 }}>
              <Typography variant="h3" component="h1" gutterBottom fontWeight={600} sx={{ fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3rem' } }}>
                Admin Dashboard
              </Typography>
              <Typography variant="h6" sx={{ fontSize: { xs: '0.9rem', sm: '1.25rem' } }}>
                Welcome, {user?.name}!
              </Typography>
              <Typography variant="body1" sx={{ mt: 2, opacity: 0.9, fontSize: { xs: '0.85rem', sm: '1rem' } }}>
                Manage devotees, mentors, and community data with full administrative access.
              </Typography>
            </Box>
          </Box>
        </Paper>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <PeopleIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" component="div">
                      {stats?.totalDevotees || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Devotees
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <GroupIcon sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" component="div">
                      {stats?.totalMentors || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Mentors
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <PersonAddDisabledIcon sx={{ fontSize: 40, color: 'warning.main', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" component="div">
                      {stats?.unassignedDevotees || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Unassigned Devotees
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <CheckCircleIcon sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" component="div">
                      {stats?.completedProfiles || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Completed Profiles
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <PendingIcon sx={{ fontSize: 40, color: 'error.main', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" component="div">
                      {stats?.incompleteProfiles || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Incomplete Profiles
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Quick Actions */}
        <Typography variant="h5" gutterBottom fontWeight={600} sx={{ mb: 3 }}>
          Quick Actions
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Manage Mentors
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  View all mentors, their mentees, and assign/unassign mentor roles
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => navigate('/admin/mentors')}
                >
                  View Mentors
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Unassigned Devotees
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  View devotees without mentors and assign them to mentors
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => navigate('/admin/unassigned-devotees')}
                >
                  View Unassigned
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  All Users
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  View all users (devotees, mentors, admins) with their complete details
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => navigate('/admin/users')}
                >
                  View All Users
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Incomplete Profiles
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  View users who haven't completed their full profile details
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => navigate('/admin/users?profileCompleted=false')}
                >
                  View Incomplete
                </Button>
              </CardActions>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AdminDashboard;

