import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  CircularProgress,
  Alert,
  Chip,
  IconButton
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { mentorAPI } from '../services/api';
import { getCommunityTypeLabel, getDevoteeTypeLabel } from '../utils/enums';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AddIcon from '@mui/icons-material/Add';
import GroupAddIcon from '@mui/icons-material/GroupAdd';

const Mentees = () => {
  const navigate = useNavigate();
  const [mentees, setMentees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMentees();
  }, []);

  const fetchMentees = async () => {
    try {
      setLoading(true);
      const response = await mentorAPI.getMentees();
      if (response.success) {
        setMentees(response.data);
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
        <Box sx={{ py: 8, display: 'flex', justifyContent: 'center' }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="h4" component="h1" fontWeight={600}>
            My Mentees
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="outlined"
              startIcon={<GroupAddIcon />}
              onClick={() => navigate('/mentees/unassigned')}
            >
              View Unassigned Devotees
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate('/mentees/add')}
            >
              Add New Mentee
            </Button>
          </Box>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {mentees.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No mentees found
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              You don't have any mentees yet. You can add a new mentee or choose from unassigned devotees.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="outlined"
                startIcon={<GroupAddIcon />}
                onClick={() => navigate('/mentees/unassigned')}
              >
                View Unassigned Devotees
              </Button>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => navigate('/mentees/add')}
              >
                Add New Mentee
              </Button>
            </Box>
          </Paper>
        ) : (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'primary.light' }}>
                  <TableCell><strong>Name</strong></TableCell>
                  <TableCell><strong>Email</strong></TableCell>
                  <TableCell><strong>Community Type</strong></TableCell>
                  <TableCell><strong>Devotee Type</strong></TableCell>
                  <TableCell><strong>Contact</strong></TableCell>
                  <TableCell align="center"><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mentees.map((mentee) => (
                  <TableRow key={mentee.id} hover>
                    <TableCell>{mentee.full_legal_name || mentee.name}</TableCell>
                    <TableCell>{mentee.email}</TableCell>
                    <TableCell>
                      <Chip
                        label={getCommunityTypeLabel(mentee.community_type_id)}
                        size="small"
                        color="primary"
                      />
                    </TableCell>
                    <TableCell>
                      {mentee.type ? (
                        <Chip
                          label={getDevoteeTypeLabel(mentee.type)}
                          size="small"
                          color="secondary"
                        />
                      ) : (
                        '-'
                      )}
                    </TableCell>
                    <TableCell>{mentee.contact_no || '-'}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        color="primary"
                        onClick={() => navigate(`/mentees/${mentee.id}`)}
                      >
                        <VisibilityIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </Container>
  );
};

export default Mentees;

