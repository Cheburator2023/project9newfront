import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {},
  modal: {
    padding: theme.spacing(4),
  },
  title: {
    textAlign: 'center',
  },
  buttonContainer: {
    margin: '20px 0 0',
    justifyContent: 'space-between',
  },
}));
