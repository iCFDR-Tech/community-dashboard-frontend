import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Paper,
  TextField,
  Alert,
  CircularProgress
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { contactAPI } from '../services/api';
import PeopleIcon from '@mui/icons-material/People';
import GroupsIcon from '@mui/icons-material/Groups';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

const Landing = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [contactLoading, setContactLoading] = useState(false);
  const [contactError, setContactError] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  const handleContactChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    });
    setContactError('');
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactError('');
    setContactLoading(true);

    // Validate
    if (!contactForm.name || !contactForm.email || !contactForm.subject || !contactForm.message) {
      setContactError('All fields are required');
      setContactLoading(false);
      return;
    }

    try {
      const response = await contactAPI.submitContact(contactForm);
      if (response.success) {
        setContactSuccess(true);
        setContactForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setContactSuccess(false), 5000);
      }
    } catch (err) {
      setContactError(err.message || 'Failed to submit contact form');
    } finally {
      setContactLoading(false);
    }
  };

  const slides = [
    {
      title: 'Welcome to Community Dashboard',
      subtitle: 'Managing devotee community with care and devotion',
      description: 'Join our spiritual family in the journey of Krishna consciousness. Connect with mentors, track your spiritual progress, and grow together in devotion.',
      image: '/mahaprabhu.png'
    },
    {
      title: 'Guidance from Experienced Mentors',
      subtitle: 'Personal spiritual mentorship for your journey',
      description: 'Connect with dedicated mentors who guide you through the principles of bhakti yoga, helping you develop a deeper relationship with Krishna.',
      image: '/mentor.png'
    },
    {
      title: 'Daily Sadhana & Spiritual Practice',
      subtitle: 'Strengthen your spiritual foundation',
      description: 'Track your daily chanting, reading, and spiritual practices. Build consistent habits that bring you closer to Krishna consciousness.',
      image: '/sadhana.png'
    },
    {
      title: 'Follow Srila Prabhupada\'s Teachings',
      subtitle: 'Walking in the footsteps of our founder-acharya',
      description: 'Learn and practice the timeless wisdom of Srila Prabhupada, who brought Krishna consciousness to the world. Hare Krishna!',
      image: '/prabhupada.jpg'
    }
  ];

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <Box>
      {/* Hero/Slideshow Section */}
      <Box
        sx={{
          minHeight: '650px',
          background: 'linear-gradient(135deg, #fff8f0 0%, #ffffff 100%)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          py: 4
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={4} alignItems="center" sx={{ minHeight: '550px' }}>
            {/* Left Side - Text Content */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  pr: { md: 4 },
                  opacity: 1,
                  transition: 'opacity 0.5s ease-in-out'
                }}
              >
                <Typography
                  variant="h2"
                  component="h1"
                  gutterBottom
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                    color: 'primary.main',
                    mb: 2
                  }}
                >
                  {slides[currentSlide].title}
                </Typography>
                <Typography
                  variant="h5"
                  component="p"
                  gutterBottom
                  sx={{
                    fontSize: { xs: '1.1rem', sm: '1.3rem', md: '1.5rem' },
                    color: 'text.primary',
                    mb: 3,
                    fontWeight: 500
                  }}
                >
                  {slides[currentSlide].subtitle}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '0.95rem', sm: '1rem', md: '1.1rem' },
                    color: 'text.secondary',
                    mb: 4,
                    lineHeight: 1.8
                  }}
                >
                  {slides[currentSlide].description}
                </Typography>

                {/* Fixed Buttons Section */}
                <Box sx={{ mb: 4 }}>
                  <Button
                    variant="contained"
                    size="large"
                    sx={{
                      mr: 2,
                      mb: { xs: 2, sm: 0 },
                      px: 4,
                      py: 1.5,
                      fontSize: '1rem'
                    }}
                    onClick={() => navigate('/signup')}
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1rem'
                    }}
                    href="#about"
                  >
                    Learn More
                  </Button>
                </Box>

                {/* Slide Indicators - Fixed Position */}
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 2 }}>
                  {slides.map((_, index) => (
                    <Box
                      key={index}
                      component="span"
                      sx={{
                        display: 'inline-block',
                        width: currentSlide === index ? 40 : 12,
                        height: 12,
                        borderRadius: 6,
                        backgroundColor: currentSlide === index ? 'primary.main' : 'rgba(255, 111, 0, 0.3)',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        '&:hover': {
                          backgroundColor: currentSlide === index ? 'primary.dark' : 'rgba(255, 111, 0, 0.5)'
                        }
                      }}
                      onClick={() => setCurrentSlide(index)}
                    />
                  ))}
                </Box>
              </Box>
            </Grid>

            {/* Right Side - Image */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  position: 'relative',
                  height: { xs: '300px', sm: '400px', md: '500px' },
                  borderRadius: 3,
                  overflow: 'hidden',
                  boxShadow: '0 8px 32px rgba(255, 111, 0, 0.2)',
                  transition: 'all 0.5s ease-in-out'
                }}
              >
                <Box
                  component="img"
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'all 0.5s ease-in-out'
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h3"
          component="h2"
          textAlign="center"
          gutterBottom
          sx={{ mb: 6, fontWeight: 600 }}
        >
          Features
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <PeopleIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
              <CardContent>
                <Typography variant="h5" component="h3" gutterBottom>
                  Devotee Management
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Comprehensive system to manage devotee information, track spiritual progress, and maintain detailed records.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <GroupsIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
              <CardContent>
                <Typography variant="h5" component="h3" gutterBottom>
                  Mentor-Mentee Connection
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Build and maintain strong spiritual relationships with mentors guiding your devotional journey.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <SupportAgentIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
              <CardContent>
                <Typography variant="h5" component="h3" gutterBottom>
                  Community Support
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Connect with VOICE, BACE, Temple IYF, and other community programs for holistic development.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* About Section */}
      <Box id="about" sx={{ backgroundColor: 'grey.100', py: 8 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            component="h2"
            textAlign="center"
            gutterBottom
            sx={{ mb: 4, fontWeight: 600 }}
          >
            About Us
          </Typography>
          <Paper sx={{ p: 4 }}>
            <Typography variant="body1" paragraph>
              The Community Dashboard is a comprehensive management system designed to facilitate
              the spiritual growth and development of devotees in the ISKCON community. Our platform
              serves various programs including VOICE (Vedic Oasis for Inspirational Cultural and Education),
              BACE (Bhaktivedanta Academy for Culture and Education), Temple IYF (ISKCON Youth Forum), and more.
            </Typography>
            <Typography variant="body1" paragraph>
              We provide a centralized platform where devotees can maintain their profiles, connect with
              mentors, track their spiritual journey, and stay engaged with community activities. Mentors
              can efficiently manage and support their mentees, ensuring personalized guidance and care.
            </Typography>
            <Typography variant="body1">
              Our mission is to leverage technology to strengthen the bonds within our spiritual community
              and support each devotee's journey towards Krishna consciousness.
            </Typography>
          </Paper>
        </Container>
      </Box>

      {/* Contact Section */}
      <Container id="contact" maxWidth="md" sx={{ py: 8 }}>
        <Typography
          variant="h3"
          component="h2"
          textAlign="center"
          gutterBottom
          sx={{ mb: 4, fontWeight: 600 }}
        >
          Contact Us
        </Typography>

        {contactSuccess && (
          <Alert severity="success" sx={{ mb: 3 }}>
            Thank you for contacting us! We will get back to you soon.
          </Alert>
        )}

        {contactError && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {contactError}
          </Alert>
        )}

        <Paper sx={{ p: 4 }}>
          <Box component="form" onSubmit={handleContactSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  label="Name"
                  name="name"
                  value={contactForm.name}
                  onChange={handleContactChange}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  label="Email"
                  name="email"
                  type="email"
                  value={contactForm.email}
                  onChange={handleContactChange}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  required
                  label="Subject"
                  name="subject"
                  value={contactForm.subject}
                  onChange={handleContactChange}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  required
                  label="Message"
                  name="message"
                  multiline
                  rows={4}
                  value={contactForm.message}
                  onChange={handleContactChange}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  fullWidth
                  disabled={contactLoading}
                >
                  {contactLoading ? <CircularProgress size={24} /> : 'Send Message'}
                </Button>
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Our Locations
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>ISKCON Prayagraj:</strong> Prayagraj, Uttar Pradesh
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>ISKCON Varanasi:</strong> Varanasi, Uttar Pradesh
            </Typography>
            <Typography variant="body2">
              <strong>Email:</strong> info@iskconprayagraj.org
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Landing;

