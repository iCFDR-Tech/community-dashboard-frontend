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
  Paper,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { adminAPI, getImageUrl } from '../services/api';
import {
  getCommunityTypeLabel,
  getGenderLabel,
  getRoleLabel,
  getTempleLabel,
  getDevoteeTypeLabel,
  ROLE
} from '../utils/enums';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import PersonIcon from '@mui/icons-material/Person';

const AdminUserDetails = () => {
  const navigate = useNavigate();
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [roleDialog, setRoleDialog] = useState(false);
  const [selectedRole, setSelectedRole] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    loadUserDetails();
  }, [userId]);

  const loadUserDetails = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getUserDetails(userId);
      if (response.success) {
        setUser(response.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load user details');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenRoleDialog = () => {
    setSelectedRole(user.role);
    setRoleDialog(true);
  };

  const handleCloseRoleDialog = () => {
    setRoleDialog(false);
    setSelectedRole('');
  };

  const handleUpdateRole = async () => {
    if (!selectedRole) return;

    try {
      setUpdating(true);
      const response = await adminAPI.updateUserRole(userId, selectedRole);
      if (response.success) {
        await loadUserDetails();
        handleCloseRoleDialog();
      }
    } catch (err) {
      setError(err.message || 'Failed to update role');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Loading user details...</Typography>
        </Box>
      </Container>
    );
  }

  if (error && !user) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          <Alert severity="error">{error}</Alert>
          <Button onClick={() => navigate('/admin/users')} sx={{ mt: 2 }}>
            Back to Users
          </Button>
        </Box>
      </Container>
    );
  }

  const profile = user?.profile;

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <IconButton onClick={() => navigate(-1)} sx={{ mr: 2 }}>
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h4" component="h1" fontWeight={600}>
              User Details
            </Typography>
          </Box>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {/* Profile Header */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
            <Avatar
              src={getImageUrl(profile?.photo_url)}
              alt={user.name}
              sx={{ width: 100, height: 100, mr: 3 }}
            >
              {user.name?.[0]}
            </Avatar>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h5" gutterBottom>
                {profile?.full_legal_name || user.name}
              </Typography>
              {profile?.initiated_name && (
                <Typography variant="body1" color="text.secondary" gutterBottom>
                  Initiated Name: {profile.initiated_name}
                </Typography>
              )}
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
                <Chip
                  label={getRoleLabel(user.role)}
                  color={user.role === ROLE.MENTOR ? 'success' : user.role === ROLE.ADMIN ? 'error' : 'primary'}
                />
                <Chip
                  label={getGenderLabel(user.gender_id)}
                  variant="outlined"
                />
                <Chip
                  label={getCommunityTypeLabel(user.community_type_id)}
                  variant="outlined"
                  color="primary"
                />
                <Chip
                  label={user.profile_completed ? 'Profile Completed' : 'Profile Incomplete'}
                  color={user.profile_completed ? 'success' : 'error'}
                  icon={user.profile_completed ? <CheckCircleIcon /> : <CancelIcon />}
                />
              </Box>
            </Box>
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={handleOpenRoleDialog}
            >
              Change Role
            </Button>
          </Box>
        </Paper>

        <Grid container spacing={3}>
          {/* Basic Information */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Basic Information
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <List dense>
                  <ListItem>
                    <ListItemText
                      primary="Email"
                      secondary={user.email}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText
                      primary="Contact Number"
                      secondary={profile?.contact_no || 'Not provided'}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText
                      primary="WhatsApp Number"
                      secondary={profile?.whatsapp_no || 'Not provided'}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText
                      primary="Date of Birth"
                      secondary={profile?.dob ? new Date(profile.dob).toLocaleDateString() : 'Not provided'}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText
                      primary="Temple"
                      secondary={getTempleLabel(user.temple_id)}
                    />
                  </ListItem>
                  {profile?.diksha_guru_name && (
                    <ListItem>
                      <ListItemText
                        primary="Diksha Guru"
                        secondary={profile.diksha_guru_name}
                      />
                    </ListItem>
                  )}
                  {profile?.type && (
                    <ListItem>
                      <ListItemText
                        primary="Devotee Type"
                        secondary={getDevoteeTypeLabel(profile.type)}
                      />
                    </ListItem>
                  )}
                  {user.mentor_name && (
                    <ListItem>
                      <ListItemText
                        primary="Mentor"
                        secondary={user.mentor_name}
                      />
                    </ListItem>
                  )}
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* Address */}
          {profile && (
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Address
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  {profile.house_no ? (
                    <List dense>
                      <ListItem>
                        <ListItemText
                          primary="House No."
                          secondary={profile.house_no}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText
                          primary="Street"
                          secondary={profile.street}
                        />
                      </ListItem>
                      {profile.town_city && (
                        <ListItem>
                          <ListItemText
                            primary="Town/City"
                            secondary={profile.town_city}
                          />
                        </ListItem>
                      )}
                      <ListItem>
                        <ListItemText
                          primary="District"
                          secondary={profile.district}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText
                          primary="State"
                          secondary={profile.state}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText
                          primary="Country"
                          secondary={profile.country}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText
                          primary="Pincode"
                          secondary={profile.pincode}
                        />
                      </ListItem>
                    </List>
                  ) : (
                    <Typography color="text.secondary">
                      Address not provided
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* Professional Info */}
          {profile && (
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Professional & Education
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <List dense>
                    <ListItem>
                      <ListItemText
                        primary="Occupation"
                        secondary={profile.occupation || 'Not provided'}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary="Education Background"
                        secondary={profile.education_background || 'Not provided'}
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* Emergency Contact */}
          {profile?.emergency_contact_details && (
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Emergency Contact
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <List dense>
                    <ListItem>
                      <ListItemText
                        primary="Name"
                        secondary={profile.emergency_contact_details.name}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary="Phone"
                        secondary={profile.emergency_contact_details.phone_no}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary="Relationship"
                        secondary={profile.emergency_contact_details.relationship}
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* Mentees (if user is mentor) */}
          {user.mentees && user.mentees.length > 0 && (
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Mentees ({user.mentees.length})
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Grid container spacing={2}>
                    {user.mentees.map((mentee) => (
                      <Grid item xs={12} sm={6} md={4} key={mentee.id}>
                        <Paper variant="outlined" sx={{ p: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <PersonIcon sx={{ mr: 1, color: 'text.secondary' }} />
                            <Typography variant="body1">
                              {mentee.full_legal_name || mentee.name}
                            </Typography>
                          </Box>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            {mentee.email}
                          </Typography>
                          <Chip
                            label={mentee.profile_completed ? 'Profile Complete' : 'Profile Incomplete'}
                            size="small"
                            color={mentee.profile_completed ? 'success' : 'error'}
                          />
                          <Button
                            size="small"
                            fullWidth
                            sx={{ mt: 1 }}
                            onClick={() => navigate(`/admin/users/${mentee.id}`)}
                          >
                            View Details
                          </Button>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* Incomplete Profile Warning */}
          {!user.profile_completed && (
            <Grid item xs={12}>
              <Alert severity="warning">
                <Typography variant="body1" gutterBottom>
                  <strong>Profile Incomplete</strong>
                </Typography>
                <Typography variant="body2">
                  This user has not filled in their complete profile details yet. They need to complete
                  the full profile form including address, documents, and professional information.
                </Typography>
              </Alert>
            </Grid>
          )}
        </Grid>

        {/* Change Role Dialog */}
        <Dialog open={roleDialog} onClose={handleCloseRoleDialog} maxWidth="sm" fullWidth>
          <DialogTitle>
            Change Role for {user?.name}
          </DialogTitle>
          <DialogContent>
            <FormControl fullWidth sx={{ mt: 2 }}>
              <InputLabel>Select Role</InputLabel>
              <Select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                label="Select Role"
              >
                <MenuItem value={ROLE.DEVOTEE}>Devotee</MenuItem>
                <MenuItem value={ROLE.MENTOR}>Mentor</MenuItem>
                <MenuItem value={ROLE.ADMIN}>Admin</MenuItem>
              </Select>
            </FormControl>
            <Alert severity="info" sx={{ mt: 2 }}>
              Changing to Mentor or Admin will grant additional permissions.
            </Alert>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseRoleDialog} disabled={updating}>
              Cancel
            </Button>
            <Button
              onClick={handleUpdateRole}
              variant="contained"
              disabled={!selectedRole || updating}
            >
              {updating ? <CircularProgress size={24} /> : 'Update Role'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
};

export default AdminUserDetails;

