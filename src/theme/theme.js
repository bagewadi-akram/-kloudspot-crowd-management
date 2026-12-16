import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',

    primary: {
      main: '#174D58',
      dark: '#103943',
      light: '#EAF1F2',
      contrastText: '#FFFFFF',
    },

    secondary: {
      main: '#36A6A0',
    },

    background: {
      default: '#F5F7F8',
      paper: '#FFFFFF',
    },

    text: {
      primary: '#20343A',
      secondary: '#718187',
    },

    success: {
      main: '#239B72',
    },

    warning: {
      main: '#E6A23C',
    },

    error: {
      main: '#D9534F',
    },

    divider: '#E8EDEF',
  },

  typography: {
    fontFamily: '"Inter", "Roboto", "Arial", sans-serif',

    h1: {
      fontSize: '2rem',
      fontWeight: 700,
    },

    h2: {
      fontSize: '1.6rem',
      fontWeight: 700,
    },

    h3: {
      fontSize: '1.3rem',
      fontWeight: 600,
    },

    h4: {
      fontSize: '1.1rem',
      fontWeight: 600,
    },

    body1: {
      fontSize: '0.95rem',
    },

    body2: {
      fontSize: '0.85rem',
    },

    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 10,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 20px',
          boxShadow: 'none',
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          boxShadow: '0 2px 12px rgba(24, 55, 65, 0.04)',
          border: '1px solid #E8EDEF',
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

export default theme;