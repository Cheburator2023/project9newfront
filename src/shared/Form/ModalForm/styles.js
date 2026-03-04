import { makeStyles } from '@material-ui/core';

export default makeStyles((theme) => ({
  root: {
    background: theme.palette.grey[200],
    maxHeight: 'calc(100vh - 100px)',
    position: 'relative',
    width: 700,
    [theme.breakpoints.down('sm')]: {
      maxHeight: '100%',
    },
  },
  action: {
    position: 'sticky',
    top: 0,
    padding: theme.spacing(0),
    display: 'flex',
    alignItems: 'center',
    zIndex: 2,
  },
  grow: {
    flexGrow: 1,
  },
  form: {
    padding: theme.spacing(2, 4),
  },
  btn: {
    width: '45%',
  },
}));
