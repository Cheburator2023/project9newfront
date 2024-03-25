import { makeStyles } from '@material-ui/core';

export default makeStyles((theme) => ({
  root: {
    minWidth: 550,
    padding: theme.spacing(0, 1, 2, 1),
  },
  container: {
    maxHeight: 'calc(50vh - 100px)',
    overflowY: 'auto',
  },
}));
