import './index.css'

import { createTheme } from '@material-ui/core/styles';
// import indiga from '@material-ui/core/colors/indigo'
// Create a theme instance.
const primaryColor = '#0a2896';
const primaryTextColor = '#ffffff';

const mainTheme = createTheme({
  palette: {
    primary: {
      main: primaryColor,
      contrastText: primaryTextColor,
    },
    secondary: {
      main: '#ed1c24',
      contrastText: '#ffffff',
    },
    background: {
      default: '#F5F5F5',
    },
  },
  typography: {
    fontFamily: 'sans-serif',
  },
  overrides: {},
});

export default mainTheme;
