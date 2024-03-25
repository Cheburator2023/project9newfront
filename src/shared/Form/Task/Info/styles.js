import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    width: '100%',
  },
  header: {
    background: theme.palette.grey[100],
  },
  info: {
    width: '100%',
    overflowY: 'auto',
    borderRight: `1px solid ${theme.palette.grey[300]}`,
  },
  form: {
    width: '60%',
    overflowY: 'auto',
    padding: theme.spacing(4, 4),
    background: theme.palette.grey[50],
    position: 'relative',
  },
  btn: {
    '& > *': {
      marginRight: theme.spacing(1),
    },
  },
  access: {
    padding: theme.spacing(4),
  },
  container: {
    maxHeight: 'calc(100vh - 100px)',
    overflowY: 'auto',
  },
}));
