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
  access: {
    padding: theme.spacing(4),
  },
  title: {
    padding: theme.spacing(2),
    alignItems: 'center',
    display: 'flex',
  },
  grow: {
    flexGrow: 1,
  },
  content: {
    display: 'flex',
  },
  info: {
    width: '40%',
  },
  form: {
    background: theme.palette.grey[200],
  },
}));
