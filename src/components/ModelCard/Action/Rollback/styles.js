import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {},
  diagram: {
    width: '75%',
  },
  info: {
    width: '25%',
    background: theme.palette.grey[100],
    padding: theme.spacing(4),
  },
  stepper: {
    padding: 0,
    backgroundColor: theme.palette.grey[100],
  },
  stepConnector: {
    padding: '8px 0',
  },
  stepContent: {
    marginTop: '15px',
  },
  buttonRollback: {
    marginRight: '10px',
  },
  rollbackLabel: {
    marginBottom: '20px',
  },
}));
