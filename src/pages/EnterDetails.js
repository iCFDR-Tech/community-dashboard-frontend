import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  Paper,
  Alert,
  CircularProgress
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { devoteeAPI } from '../services/api';
import { isAadharRequired, isPanRequired } from '../utils/enums';
import PersonalInfoStep from '../components/steps/PersonalInfoStep';
import AddressStep from '../components/steps/AddressStep';
import DocumentsStep from '../components/steps/DocumentsStep';
import ProfessionalInfoStep from '../components/steps/ProfessionalInfoStep';

const steps = ['Personal Information', 'Address Details', 'Documents', 'Professional Info'];

const EnterDetails = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [dikshaGurus, setDikshaGurus] = useState([]);
  
  const [formData, setFormData] = useState({
    // Personal Info
    full_legal_name: '',
    initiated_name: '',
    type: '',
    diksha_guru_id: '',
    dob: '',
    contact_no: '',
    whatsapp_no: '',
    email: user?.email || '',
    
    // Address
    house_no: '',
    street: '',
    town_city: '',
    district: '',
    state: '',
    country: 'India',
    pincode: '',
    
    // Documents
    photo: null,
    photo_url: '',
    aadhar_no: '',
    aadhar_front: null,
    aadhar_front_url: '',
    aadhar_back: null,
    aadhar_back_url: '',
    pan_card_no: '',
    pan_card_front: null,
    pan_card_front_url: '',
    
    // Professional
    occupation: '',
    education_background: '',
    emergency_contact_name: '',
    emergency_contact_phone: '',
    emergency_contact_relationship: ''
  });

  useEffect(() => {
    // Fetch diksha gurus
    devoteeAPI.getDikshaGurus()
      .then(response => {
        if (response.success) {
          setDikshaGurus(response.data);
        }
      })
      .catch(err => console.error('Error fetching diksha gurus:', err));

    // Fetch existing profile if available
    devoteeAPI.getProfile()
      .then(response => {
        if (response.success && response.data) {
          const profile = response.data;
          
          // Format DOB to YYYY-MM-DD for date input (remove timestamp if present)
          let formattedDob = '';
          if (profile.dob) {
            const dobDate = new Date(profile.dob);
            if (!isNaN(dobDate.getTime())) {
              formattedDob = dobDate.toISOString().split('T')[0];
            }
          }
          
          setFormData(prev => ({
            ...prev,
            full_legal_name: profile.full_legal_name || '',
            initiated_name: profile.initiated_name || '',
            type: profile.type || '',
            diksha_guru_id: profile.diksha_guru_id || '',
            dob: formattedDob,
            contact_no: profile.contact_no || '',
            whatsapp_no: profile.whatsapp_no || '',
            email: profile.email || user?.email || '',
            house_no: profile.house_no || '',
            street: profile.street || '',
            town_city: profile.town_city || '',
            district: profile.district || '',
            state: profile.state || '',
            country: profile.country || 'India',
            pincode: profile.pincode ? String(profile.pincode) : '', // Convert to string
            photo_url: profile.photo_url || '',
            aadhar_no: profile.aadhar_no || '',
            aadhar_front_url: profile.aadhar_front_url || '',
            aadhar_back_url: profile.aadhar_back_url || '',
            pan_card_no: profile.pan_card_no || '',
            pan_card_front_url: profile.pan_card_front_url || '',
            occupation: profile.occupation || '',
            education_background: profile.education_background || '',
            emergency_contact_name: profile.emergency_contact_details?.name || '',
            emergency_contact_phone: profile.emergency_contact_details?.phone_no || '',
            emergency_contact_relationship: profile.emergency_contact_details?.relationship || ''
          }));
        }
      })
      .catch(err => console.error('Error fetching profile:', err));
  }, [user]);

  const validateStep = (step) => {
    const errors = [];
    const aadharRequired = isAadharRequired(user?.gender_id, user?.community_type_id);
    const panRequired = isPanRequired(user?.gender_id, user?.community_type_id);
    
    switch (step) {
      case 0: // Personal Info
        if (!formData.full_legal_name.trim()) errors.push('Full legal name is required');
        if (!formData.dob) errors.push('Date of birth is required');
        if (!formData.contact_no || formData.contact_no.length !== 10) errors.push('Valid 10-digit contact number is required');
        if (!formData.whatsapp_no || formData.whatsapp_no.length !== 10) errors.push('Valid 10-digit WhatsApp number is required');
        if (!formData.email.trim()) errors.push('Email is required');
        break;
        
      case 1: // Address
        if (!formData.house_no.trim()) errors.push('House number is required');
        if (!formData.street.trim()) errors.push('Street is required');
        if (!formData.district.trim()) errors.push('District is required');
        if (!formData.state.trim()) errors.push('State is required');
        if (!formData.country.trim()) errors.push('Country is required');
        if (!formData.pincode || formData.pincode.length !== 6) errors.push('Valid 6-digit pincode is required');
        break;
        
      case 2: // Documents - Photo, Aadhar, PAN based on category
        // Photo is always required (either new file or existing URL)
        if (!formData.photo && !formData.photo_url) errors.push('Profile photo is required');
        
        // Aadhar validation if required for this category
        if (aadharRequired) {
          if (!formData.aadhar_no || formData.aadhar_no.length !== 12) {
            errors.push('Valid 12-digit Aadhar number is required');
          }
          if (!formData.aadhar_front && !formData.aadhar_front_url) {
            errors.push('Aadhar front image is required');
          }
          if (!formData.aadhar_back && !formData.aadhar_back_url) {
            errors.push('Aadhar back image is required');
          }
        }
        
        // PAN validation if required for this category
        if (panRequired) {
          if (!formData.pan_card_no || formData.pan_card_no.length !== 10) {
            errors.push('Valid 10-character PAN number is required');
          }
          if (!formData.pan_card_front && !formData.pan_card_front_url) {
            errors.push('PAN card image is required');
          }
        }
        break;
        
      case 3: // Professional Info - All fields required
        // Occupation is required (except for Kids & Teens who don't see this field)
        if (user?.community_type_id !== 6 && (!formData.occupation || !formData.occupation.trim())) {
          errors.push('Occupation is required');
        }
        if (!formData.education_background) {
          errors.push('Education background is required');
        }
        if (!formData.emergency_contact_name || !formData.emergency_contact_name.trim()) {
          errors.push('Emergency contact name is required');
        }
        if (!formData.emergency_contact_phone || formData.emergency_contact_phone.length !== 10) {
          errors.push('Valid 10-digit emergency contact phone is required');
        }
        if (!formData.emergency_contact_relationship || !formData.emergency_contact_relationship.trim()) {
          errors.push('Emergency contact relationship is required');
        }
        break;
        
      default:
        break;
    }
    
    return errors;
  };

  const handleNext = () => {
    const errors = validateStep(activeStep);
    
    if (errors.length > 0) {
      setError(errors.join('. '));
      return;
    }
    
    setError(''); // Clear any existing errors
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    
    if (files) {
      setFormData(prev => ({
        ...prev,
        [name]: files[0]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async () => {
    // Validate the last step before submitting
    const errors = validateStep(activeStep);
    
    if (errors.length > 0) {
      setError(errors.join('. '));
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Create FormData for multipart upload
      const submitData = new FormData();
      
      // Add all form fields
      submitData.append('full_legal_name', formData.full_legal_name);
      submitData.append('initiated_name', formData.initiated_name || '');
      submitData.append('type', formData.type || '');
      submitData.append('diksha_guru_id', formData.diksha_guru_id || '');
      submitData.append('dob', formData.dob);
      submitData.append('contact_no', formData.contact_no);
      submitData.append('whatsapp_no', formData.whatsapp_no);
      submitData.append('email', formData.email);
      
      // Address
      submitData.append('house_no', formData.house_no);
      submitData.append('street', formData.street);
      submitData.append('town_city', formData.town_city || '');
      submitData.append('district', formData.district);
      submitData.append('state', formData.state);
      submitData.append('country', formData.country);
      submitData.append('pincode', formData.pincode);
      
      // Documents
      if (formData.photo) submitData.append('photo', formData.photo);
      submitData.append('aadhar_no', formData.aadhar_no || '');
      if (formData.aadhar_front) submitData.append('aadhar_front', formData.aadhar_front);
      if (formData.aadhar_back) submitData.append('aadhar_back', formData.aadhar_back);
      submitData.append('pan_card_no', formData.pan_card_no || '');
      if (formData.pan_card_front) submitData.append('pan_card_front', formData.pan_card_front);
      
      // Professional
      submitData.append('occupation', formData.occupation || '');
      submitData.append('education_background', formData.education_background);
      
      // Emergency contact
      const emergencyContact = {
        name: formData.emergency_contact_name,
        phone_no: formData.emergency_contact_phone,
        relationship: formData.emergency_contact_relationship
      };
      submitData.append('emergency_contact_details', JSON.stringify(emergencyContact));

      const response = await devoteeAPI.upsertProfile(submitData);
      
      if (response.success) {
        setSuccess(true);
        setTimeout(() => {
          navigate('/view-details');
        }, 2000);
      } else {
        setError(response.message || 'Failed to save profile');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while saving profile');
    } finally {
      setLoading(false);
    }
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <PersonalInfoStep
            formData={formData}
            handleChange={handleChange}
            dikshaGurus={dikshaGurus}
            user={user}
          />
        );
      case 1:
        return (
          <AddressStep
            formData={formData}
            handleChange={handleChange}
          />
        );
      case 2:
        return (
          <DocumentsStep
            formData={formData}
            handleChange={handleChange}
            user={user}
          />
        );
      case 3:
        return (
          <ProfessionalInfoStep
            formData={formData}
            handleChange={handleChange}
            user={user}
          />
        );
      default:
        return 'Unknown step';
    }
  };

  if (success) {
    return (
      <Container maxWidth="md">
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <Alert severity="success" sx={{ mb: 2 }}>
            Profile saved successfully! Redirecting...
          </Alert>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight={600}>
          Enter Full Details
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Please complete all steps to set up your full profile
        </Typography>

        <Paper sx={{ p: 3, mt: 3 }}>
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box sx={{ mt: 3, mb: 3 }}>
            {getStepContent(activeStep)}
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {activeStep === steps.length - 1 ? (
              <Button
                variant="contained"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} /> : 'Submit'}
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={handleNext}
              >
                Next
              </Button>
            )}
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default EnterDetails;

