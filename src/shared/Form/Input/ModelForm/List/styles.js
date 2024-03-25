import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  list: {
    overflow: 'auto',
  },
  search: {
    marginBottom: theme.spacing(1),
  },
}));
