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
  Tabs,
  Tab,
  Tooltip
} from '@mui/material';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { adminAPI, getImageUrl } from '../services/api';
import { getCommunityTypeLabel, getGenderLabel, getRoleLabel, ROLE } from '../utils/enums';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonIcon from '@mui/icons-material/Person';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const AdminAllUsers = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterTab, setFilterTab] = useState('all');

  useEffect(() => {
    // Check if profileCompleted filter is set in URL
    const profileCompleted = searchParams.get('profileCompleted');
    if (profileCompleted === 'false') {
      setFilterTab('incomplete');
    }
    loadUsers();
  }, [searchParams]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const params = {};
      
      // Apply filters based on tab
      if (filterTab === 'mentors') {
        params.role = ROLE.MENTOR;
      } else if (filterTab === 'devotees') {
        params.role = ROLE.DEVOTEE;
      } else if (filterTab === 'incomplete') {
        params.profileCompleted = 'false';
      } else if (filterTab === 'completed') {
        params.profileCompleted = 'true';
      }

      const response = await adminAPI.getAllUsers(params);
      if (response.success) {
        setUsers(response.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setFilterTab(newValue);
    // Remove profileCompleted param from URL when changing tabs
    searchParams.delete('profileCompleted');
    setSearchParams(searchParams);
  };

  useEffect(() => {
    if (!loading) {
      loadUsers();
    }
  }, [filterTab]);

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <IconButton onClick={() => navigate('/admin/dashboard')} sx={{ mr: 2 }}>
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h4" component="h1" fontWeight={600}>
              All Users
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {users.length} user{users.length !== 1 ? 's' : ''} found
            </Typography>
          </Box>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Filter Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={filterTab} onChange={handleTabChange}>
            <Tab label="All" value="all" />
            <Tab label="Devotees" value="devotees" />
            <Tab label="Mentors" value="mentors" />
            <Tab label="Completed Profiles" value="completed" />
            <Tab label="Incomplete Profiles" value="incomplete" />
          </Tabs>
        </Box>

        {loading ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <CircularProgress />
            <Typography sx={{ mt: 2 }}>Loading users...</Typography>
          </Box>
        ) : users.length === 0 ? (
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 8 }}>
              <PersonIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                No users found
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {users.map((user) => (
              <Grid item xs={12} md={6} lg={4} key={user.id}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                      <Avatar
                        src={getImageUrl(user.photo_url)}
                        alt={user.name}
                        sx={{ width: 50, height: 50, mr: 2 }}
                      >
                        {user.name?.[0]}
                      </Avatar>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" component="div" sx={{ fontSize: '1rem' }}>
                          {user.full_legal_name || user.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" noWrap>
                          {user.email}
                        </Typography>
                      </Box>
                      <Tooltip title={user.profile_completed ? 'Profile Completed' : 'Profile Incomplete'}>
                        {user.profile_completed ? (
                          <CheckCircleIcon color="success" fontSize="small" />
                        ) : (
                          <CancelIcon color="error" fontSize="small" />
                        )}
                      </Tooltip>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1 }}>
                      <Chip
                        label={getRoleLabel(user.role)}
                        size="small"
                        color={user.role === ROLE.MENTOR ? 'success' : user.role === ROLE.ADMIN ? 'error' : 'default'}
                      />
                      <Chip
                        label={getGenderLabel(user.gender_id)}
                        size="small"
                        variant="outlined"
                      />
                      <Chip
                        label={getCommunityTypeLabel(user.community_type_id)}
                        size="small"
                        variant="outlined"
                        color="primary"
                      />
                    </Box>

                    {user.mentor_name && (
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontSize: '0.85rem' }}>
                        Mentor: {user.mentor_name}
                      </Typography>
                    )}

                    {user.contact_no && (
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontSize: '0.85rem' }}>
                        📞 {user.contact_no}
                      </Typography>
                    )}

                    <Button
                      variant="contained"
                      size="small"
                      fullWidth
                      sx={{ mt: 1 }}
                      onClick={() => navigate(`/admin/users/${user.id}`)}
                    >
                      View Details
                    </Button>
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

export default AdminAllUsers;

