import { fade, makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  card: {
    margin: 8,
    userSelect: 'none',
    backgroundColor: fade(theme.palette.primary.main, 1),
    color: fade(theme.palette.primary.contrastText, 1),
    height: 150,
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
