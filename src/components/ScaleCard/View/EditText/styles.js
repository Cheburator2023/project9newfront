import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    cursor: 'text',
  },
  form: {
    width: '100%',
  },
  action: {
    display: 'flex',
    width: '100%',
  },
  grow: {
    flexGrow: 1,
  },
  btn: {
    margin: theme.spacing(1, 0.5),
  },
  item: {
    paddingLeft: 0,
  },
}));
