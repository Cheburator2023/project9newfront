import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  icon: {
    '&:hover': {
      cursor: 'pointer',
      color: '#000',
    },
  },
  button: {
    padding: theme.spacing(2),
    width: '100%',
  },
  list: {
    flexGrow: 1,
    overflow: 'auto',
  },
  buttonLabel: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    opacity: 0.5,
  },
}));
