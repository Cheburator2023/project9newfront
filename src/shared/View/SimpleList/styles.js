import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  item: {
    display: 'flex',
    width: '100%',
    padding: theme.spacing(0.5, 0),
  },
  label: {
    width: '40%',
    opacity: 0.55,
    textOverflow: 'ellipsis',
    overflowX: 'hidden',
    ...theme.typography.body1,
  },
  value: {
    width: '60%',
    paddingLeft: theme.spacing(2),
    overflowX: 'hidden',
    textOverflow: 'ellipsis',
    wordWrap: 'break-word',
    ...theme.typography.body1,
  },
}));
