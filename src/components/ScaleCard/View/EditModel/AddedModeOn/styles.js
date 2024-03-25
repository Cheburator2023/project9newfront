import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  list: {
    flexGrow: 1,
    overflow: 'auto',
  },
  search: {
    marginBottom: theme.spacing(0),
  },
  button: {
    padding: theme.spacing(2),
    width: '100%',
  },
  buttonLabel: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    opacity: 0.5,
  },
}));
