import { makeStyles } from '@material-ui/core';

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    alignItems: 'flex-start',
    marginBottom: theme.spacing(2),
    marginTop: theme.spacing(4),
  },
  grow: {
    flexGrow: 1,
  },
  form: {
    width: '100%',
    maxWidth: 200,
  },
  Select: {
    padding: theme.spacing(2),
  },
  instance: {
    width: 100,
  },
}));

export default useStyles;

