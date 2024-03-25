import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    width: '100%',
    marginBottom: theme.spacing(1),
  },
  item: {
    width: '50%',
  },
  itemTrue: {
    background: '#81C784',
    color: '#ffffff',
  },
  itemFalse: {
    background: '#FF5722',
    color: '#ffffff',
  },
  header: {
    margin: theme.spacing(0, 1.5, 1, 1.5),
  },
  footer: {
    margin: theme.spacing(0, 2, 3, 1.5),
  },
  disabled: {
    color: theme.palette.primary.contrastText,
  },
}));
