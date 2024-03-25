import { alpha, makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  card: {
    userSelect: 'none',
    backgroundColor: alpha(theme.palette.primary.main, 1),
    color: alpha(theme.palette.primary.contrastText, 1),
    height: 'auto',
  },
  cardContent: {
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing(1),
    height: '100%',
  },
  deleteIconContainer: {
    textAlign: 'end',
  },
  deleteIcon: {
    '&:hover': {
      cursor: 'pointer',
    },
  },
  opacity: {
    opacity: 0.7,
  },
  grow: {
    flexGrow: 1,
  },
}));
