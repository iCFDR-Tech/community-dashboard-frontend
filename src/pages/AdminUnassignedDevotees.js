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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Tooltip
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { adminAPI, getImageUrl } from '../services/api';
import { getCommunityTypeLabel, getGenderLabel } from '../utils/enums';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonIcon from '@mui/icons-material/Person';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const AdminUnassignedDevotees = () => {
  const navigate = useNavigate();
  const [devotees, setDevotees] = useState([]);
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [assignDialog, setAssignDialog] = useState(false);
  const [selectedDevotee, setSelectedDevotee] = useState(null);
  const [selectedMentor, setSelectedMentor] = useState('');
  const [assigning, setAssigning] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [devoteesResponse, mentorsResponse] = await Promise.all([
        adminAPI.getUnassignedDevotees(),
        adminAPI.getAllMentors()
      ]);
      
      if (devoteesResponse.success) {
        setDevotees(devoteesResponse.data);
      }
      if (mentorsResponse.success) {
        setMentors(mentorsResponse.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAssignDialog = (devotee) => {
    setSelectedDevotee(devotee);
    setSelectedMentor('');
    setAssignDialog(true);
  };

  const handleCloseAssignDialog = () => {
    setAssignDialog(false);
    setSelectedDevotee(null);
    setSelectedMentor('');
  };

  const handleAssignMentor = async () => {
    if (!selectedMentor || !selectedDevotee) return;

    try {
      setAssigning(true);
      const response = await adminAPI.assignMentor(selectedDevotee.id, selectedMentor);
      if (response.success) {
        // Reload data
        await loadData();
        handleCloseAssignDialog();
      }
    } catch (err) {
      setError(err.message || 'Failed to assign mentor');
    } finally {
      setAssigning(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Loading devotees...</Typography>
        </Box>
      </Container>
    );
  }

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
              Unassigned Devotees
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {devotees.length} devotee{devotees.length !== 1 ? 's' : ''} without a mentor
            </Typography>
          </Box>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {devotees.length === 0 ? (
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 8 }}>
              <CheckCircleIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                All devotees are assigned to mentors!
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {devotees.map((devotee) => (
              <Grid item xs={12} md={6} key={devotee.id}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                      <Avatar
                        src={getImageUrl(devotee.photo_url)}
                        alt={devotee.name}
                        sx={{ width: 60, height: 60, mr: 2 }}
                      >
                        {devotee.name?.[0]}
                      </Avatar>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" component="div">
                          {devotee.full_legal_name || devotee.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {devotee.email}
                        </Typography>
                        <Box sx={{ mt: 1, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                          <Chip
                            label={getGenderLabel(devotee.gender_id)}
                            size="small"
                            variant="outlined"
                          />
                          <Chip
                            label={getCommunityTypeLabel(devotee.community_type_id)}
                            size="small"
                            variant="outlined"
                            color="primary"
                          />
                        </Box>
                      </Box>
                      <Tooltip title={devotee.profile_completed ? 'Profile Completed' : 'Profile Incomplete'}>
                        {devotee.profile_completed ? (
                          <CheckCircleIcon color="success" />
                        ) : (
                          <CancelIcon color="error" />
                        )}
                      </Tooltip>
                    </Box>

                    {devotee.contact_no && (
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        📞 {devotee.contact_no}
                      </Typography>
                    )}

                    <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                      <Button
                        variant="contained"
                        size="small"
                        fullWidth
                        onClick={() => handleOpenAssignDialog(devotee)}
                      >
                        Assign Mentor
                      </Button>
                      <Button
                        variant="outlined"
                        size="small"
                        fullWidth
                        onClick={() => navigate(`/admin/users/${devotee.id}`)}
                      >
                        View Details
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Assign Mentor Dialog */}
        <Dialog open={assignDialog} onClose={handleCloseAssignDialog} maxWidth="sm" fullWidth>
          <DialogTitle>
            Assign Mentor to {selectedDevotee?.name}
          </DialogTitle>
          <DialogContent>
            <FormControl fullWidth sx={{ mt: 2 }}>
              <InputLabel>Select Mentor</InputLabel>
              <Select
                value={selectedMentor}
                onChange={(e) => setSelectedMentor(e.target.value)}
                label="Select Mentor"
              >
                {mentors.map((mentor) => (
                  <MenuItem key={mentor.id} value={mentor.id}>
                    {mentor.full_legal_name || mentor.name} ({mentor.mentee_count} mentees)
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseAssignDialog} disabled={assigning}>
              Cancel
            </Button>
            <Button
              onClick={handleAssignMentor}
              variant="contained"
              disabled={!selectedMentor || assigning}
            >
              {assigning ? <CircularProgress size={24} /> : 'Assign'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
};

export default AdminUnassignedDevotees;

