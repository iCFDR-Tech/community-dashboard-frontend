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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { mentorAPI, getImageUrl } from '../services/api';
import { getCommunityTypeLabel, getGenderLabel } from '../utils/enums';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const MentorUnassignedDevotees = () => {
  const navigate = useNavigate();
  const [devotees, setDevotees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [selectedDevotee, setSelectedDevotee] = useState(null);
  const [assigning, setAssigning] = useState(false);

  useEffect(() => {
    loadDevotees();
  }, []);

  const loadDevotees = async () => {
    try {
      setLoading(true);
      const response = await mentorAPI.getUnassignedDevotees();
      
      if (response.success) {
        setDevotees(response.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load devotees');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenConfirmDialog = (devotee) => {
    setSelectedDevotee(devotee);
    setConfirmDialog(true);
  };

  const handleCloseConfirmDialog = () => {
    setConfirmDialog(false);
    setSelectedDevotee(null);
  };

  const handleAssignToSelf = async () => {
    if (!selectedDevotee) return;

    try {
      setAssigning(true);
      setError('');
      const response = await mentorAPI.assignDevoteeToSelf(selectedDevotee.id);
      
      if (response.success) {
        setSuccess(`${selectedDevotee.name} has been assigned as your mentee!`);
        // Reload devotees list
        await loadDevotees();
        handleCloseConfirmDialog();
        
        // Clear success message after 5 seconds
        setTimeout(() => setSuccess(''), 5000);
      }
    } catch (err) {
      setError(err.message || 'Failed to assign devotee');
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
          <IconButton onClick={() => navigate('/mentees')} sx={{ mr: 2 }}>
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h4" component="h1" fontWeight={600}>
              Unassigned Devotees
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {devotees.length} devotee{devotees.length !== 1 ? 's' : ''} available to become your mentee
            </Typography>
          </Box>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>
            {success}
          </Alert>
        )}

        {devotees.length === 0 ? (
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 8 }}>
              <CheckCircleIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                No unassigned devotees available
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                All devotees are currently assigned to mentors.
              </Typography>
              <Button
                variant="contained"
                sx={{ mt: 3 }}
                onClick={() => navigate('/mentees')}
              >
                Back to My Mentees
              </Button>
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
                        startIcon={<PersonAddIcon />}
                        onClick={() => handleOpenConfirmDialog(devotee)}
                      >
                        Add as My Mentee
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Confirm Assignment Dialog */}
        <Dialog open={confirmDialog} onClose={handleCloseConfirmDialog} maxWidth="sm" fullWidth>
          <DialogTitle>
            Confirm Assignment
          </DialogTitle>
          <DialogContent>
            <Typography>
              Are you sure you want to add <strong>{selectedDevotee?.full_legal_name || selectedDevotee?.name}</strong> as your mentee?
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              You will be responsible for guiding and mentoring this devotee.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseConfirmDialog} disabled={assigning}>
              Cancel
            </Button>
            <Button
              onClick={handleAssignToSelf}
              variant="contained"
              disabled={assigning}
              startIcon={assigning ? <CircularProgress size={20} /> : <PersonAddIcon />}
            >
              {assigning ? 'Assigning...' : 'Confirm'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
};

export default MentorUnassignedDevotees;

