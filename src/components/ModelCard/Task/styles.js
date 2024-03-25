import { makeStyles, alpha } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'flex-start',
    background: '#2196f3',
    marginBottom: theme.spacing(1),
    '&:hover': {
      background: alpha('#2196f3', 0.56),
    },
  },
  svg: {
    fill: '#ffffff',
  },
  textPrimary: {
    color: '#ffffff',
  },
  textSecondary: {
    opacity: 0.76,
    color: '#ffffff',
  },
}));
