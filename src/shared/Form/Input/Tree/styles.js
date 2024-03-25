import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    border: `2px solid ${theme.palette.grey[400]}`,
    width: '100%',
  },
  error: {
    border: `2px solid ${theme.palette.error.main}`,
  },
  list: {
    maxHeight: 400,
    overflowY: 'auto',
    padding: theme.spacing(0, 2),
  },
}));
