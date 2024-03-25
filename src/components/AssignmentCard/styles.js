import { makeStyles } from '@material-ui/core';

export default makeStyles((theme) => ({
  mark: {
    display: 'flex',

    justifyContent: 'center',
    width: 250,
    marginBottom: theme.spacing(2),
    color: 'red',
    border: 'red dotted',
  },
  btns: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: theme.spacing(2),
  },
}));
