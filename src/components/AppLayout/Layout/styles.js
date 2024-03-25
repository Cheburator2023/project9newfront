import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    display: 'flex',
    height: '100%',
    minHeight: '100vh',
    overflowX: 'hidden',
  },
  tollbar: {
    ...theme.mixins.toolbar,
  },
  content: {
    position: 'relative',
    padding: theme.spacing(5, 6),
    marginTop: theme.spacing(6),
    width: '100%',
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'auto',
  },
  contentOpen: {
    marginTop: ({ tabsCount }) => (tabsCount > 1 ? theme.spacing(12) : theme.spacing(9)),
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
  },
  contentMain: {},
}));
