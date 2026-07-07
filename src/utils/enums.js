// Enums and constants matching backend/database schema

// Role enum
export const ROLE = {
  DEVOTEE: 1,
  MENTOR: 2,
  ADMIN: 3
};

export const ROLE_OPTIONS = [
  { value: 1, label: 'Devotee' },
  { value: 2, label: 'Mentor' },
  { value: 3, label: 'Admin' }
];

// Gender enum
export const GENDER = {
  MALE: 1,
  FEMALE: 2,
  OTHER: 3
};

export const GENDER_OPTIONS = [
  { value: 1, label: 'Male' },
  { value: 2, label: 'Female' },
  { value: 3, label: 'Other' }
];

// Temple enum
export const TEMPLE = {
  ISKCON_PRAYAGRAJ: 1,
  ISKCON_VARANASI: 2,
  OTHER: 3
};

export const TEMPLE_OPTIONS = [
  { value: 1, label: 'ISKCON Prayagraj' },
  { value: 2, label: 'ISKCON Varanasi' },
  { value: 3, label: 'Other' }
];

// Community Type enum
export const COMMUNITY_TYPE = {
  VOICE: 1,
  BACE: 2,
  TEMPLE_IYF: 3,
  BRAHMACHARI: 4,
  CONGREGATION: 5,
  KIDS_TEENS: 6
};

export const COMMUNITY_TYPE_OPTIONS = [
  { value: 1, label: 'VOICE' },
  { value: 2, label: 'BACE' },
  { value: 3, label: 'Temple IYF' },
  { value: 4, label: 'Brahmachari' },
  { value: 5, label: 'Congregation' },
  { value: 6, label: 'Kids & Teens' }
];

// Devotee Type enum
export const DEVOTEE_TYPE = {
  NAKULA: 1,
  ARJUNA: 2,
  BHEEMA: 3,
  YUDHISTIR: 4,
  GRADUATE: 5,
  CURRENT_PRERNA: 6,
  GRADUATE_PRERNA: 7,
  WELL_WISHER: 8,
  DISCONNECTED: 9
};

export const DEVOTEE_TYPE_OPTIONS = [
  { value: 1, label: 'Nakula' },
  { value: 2, label: 'Arjuna' },
  { value: 3, label: 'Bheema' },
  { value: 4, label: 'Yudhistir' },
  { value: 5, label: 'Graduate' },
  { value: 6, label: 'Current Prerna' },
  { value: 7, label: 'Graduate Prerna' },
  { value: 8, label: 'Well Wisher' },
  { value: 9, label: 'Disconnected' }
];

// Center Type enum
export const CENTER_TYPE = {
  TEMPLE: 1,
  VOICE: 2,
  BACE: 3
};

// Education Background options
export const EDUCATION_OPTIONS = [
  { value: '10th school', label: '10th School' },
  { value: '12th school', label: '12th School' },
  { value: 'graduation', label: 'Graduation' },
  { value: 'post graduation', label: 'Post Graduation' }
];

// Helper functions
export const getGenderLabel = (value) => {
  const option = GENDER_OPTIONS.find(opt => opt.value === value);
  return option ? option.label : 'Unknown';
};

export const getCommunityTypeLabel = (value) => {
  const option = COMMUNITY_TYPE_OPTIONS.find(opt => opt.value === value);
  return option ? option.label : 'Unknown';
};

export const getDevoteeTypeLabel = (value) => {
  const option = DEVOTEE_TYPE_OPTIONS.find(opt => opt.value === value);
  return option ? option.label : 'Unknown';
};

export const getTempleLabel = (value) => {
  const option = TEMPLE_OPTIONS.find(opt => opt.value === value);
  return option ? option.label : 'Unknown';
};

export const getRoleLabel = (value) => {
  const option = ROLE_OPTIONS.find(opt => opt.value === value);
  return option ? option.label : 'Unknown';
};

// Check if Aadhar is required based on gender and community type
export const isAadharRequired = (genderId, communityTypeId) => {
  // Required for: VOICE Boys, BACE Boys, Brahmachari
  if (genderId === GENDER.MALE) {
    return [COMMUNITY_TYPE.VOICE, COMMUNITY_TYPE.BACE, COMMUNITY_TYPE.BRAHMACHARI].includes(communityTypeId);
  }
  // Optional for girls and other community types
  return false;
};

// Check if Pan card is required
export const isPanRequired = (genderId, communityTypeId) => {
  // Required for: VOICE Boys, BACE Boys, Brahmachari
  if (genderId === GENDER.MALE) {
    return [COMMUNITY_TYPE.VOICE, COMMUNITY_TYPE.BACE, COMMUNITY_TYPE.BRAHMACHARI].includes(communityTypeId);
  }
  return false;
};

// Check if Devotee Type is applicable (only for VOICE Boys)
export const isDevoteeTypeApplicable = (genderId, communityTypeId) => {
  return genderId === GENDER.MALE && communityTypeId === COMMUNITY_TYPE.VOICE;
};

// Check if occupation is required (not for Kids & Teens)
export const isOccupationRequired = (communityTypeId) => {
  return communityTypeId !== COMMUNITY_TYPE.KIDS_TEENS;
};

