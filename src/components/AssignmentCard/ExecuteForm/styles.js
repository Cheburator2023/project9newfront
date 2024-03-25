import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    width: 1000,
    display: 'flex',
    maxHeight: 'calc(100vh - 100px)',
    maxWidth: '100vw',
    overflowY: 'hidden',
    [theme.breakpoints.down('sm')]: {
      overflowY: 'auto',
    },
  },
  form: {
    background: theme.palette.grey[200],
  },
}));
