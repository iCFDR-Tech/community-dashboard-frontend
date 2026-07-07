import { createTheme } from '@mui/material/styles';

// Warm, spiritual color palette based on saffron/orange tones
const theme = createTheme({
  palette: {
    primary: {
      main: '#ffa040', // Light saffron/orange (lighter version of navbar)
      light: '#ffc947',
      dark: '#ff6f00', // Navbar color
      contrastText: '#fff',
    },
    secondary: {
      main: '#ffe0b2', // Very light orange/peach
      light: '#ffedcc',
      dark: '#ffca80',
      contrastText: '#5d4037',
    },
    success: {
      main: '#66bb6a', // Green
    },
    error: {
      main: '#f44336', // Red
    },
    warning: {
      main: '#ffa726', // Orange
    },
    info: {
      main: '#42a5f5', // Blue
    },
    background: {
      default: '#fff8f0', // Very light orange-tinted white
      paper: '#ffffff',
    },
    // Custom color additions for gradients
    saffron: {
      main: '#ff6f00',
      light: '#ffa040',
      lighter: '#ffc947',
      dark: '#c43e00',
    },
    lightOrange: {
      main: '#ffe0b2',
      light: '#ffedcc',
      dark: '#ffca80',
    },
    cream: {
      main: '#fff8f0',
      light: '#fffcf5',
      dark: '#fff3e0',
    },
    // Keep original saffron/orange for navbar
    navbar: {
      main: '#ff6f00',
      light: '#ffa040',
      dark: '#c43e00',
      contrastText: '#fff',
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontWeight: 600,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 600,
    },
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(255, 111, 0, 0.15)',
          transition: 'box-shadow 0.3s ease',
          '&:hover': {
            boxShadow: '0 4px 16px rgba(255, 160, 64, 0.25)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none', // Remove default MUI gradient
        },
      },
    },
  },
});

// Custom gradient utilities using saffron/orange tones
theme.gradients = {
  saffron: `linear-gradient(135deg, ${theme.palette.navbar.light} 0%, ${theme.palette.navbar.main} 100%)`,
  lightOrange: `linear-gradient(135deg, ${theme.palette.secondary.light} 0%, ${theme.palette.secondary.main} 100%)`,
  cream: `linear-gradient(135deg, ${theme.palette.cream.light} 0%, ${theme.palette.cream.main} 100%)`,
  orangeLight: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.secondary.main} 100%)`,
  orangeWhite: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, #ffffff 100%)`,
  lightWhite: `linear-gradient(135deg, ${theme.palette.secondary.light} 0%, #ffffff 100%)`,
  sunset: `linear-gradient(135deg, ${theme.palette.navbar.main} 0%, ${theme.palette.primary.main} 50%, ${theme.palette.secondary.light} 100%)`,
  warmWelcome: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.secondary.main} 100%)`,
};

export default theme;

