import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  title: {
    padding: theme.spacing(1, 2),
    background: theme.palette.grey[100],
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxSizing: 'border-box'
  },
  root: {
    width: '100%',
  },
  rootMargin: {
    marginBottom: theme.spacing(2),
  },
}));
