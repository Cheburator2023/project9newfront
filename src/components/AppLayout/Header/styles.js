import { makeStyles } from '@material-ui/core/styles';

import { drawerWidth, mainWdith } from '../Layout/constants';

export default makeStyles((theme) => ({
  appBar: {
    paddingLeft: theme.spacing(7) + 1,
    transition: theme.transitions.create(['width', 'margin', 'padding'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
  },
  appBarShift: {
    paddingLeft: drawerWidth,
    transition: theme.transitions.create(['width', 'margin', 'padding'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  tollbar: {
    ...theme.mixins.toolbar,
  },
  grow: {
    flexGrow: 1,
  },
  badgeContent: {
    paddingLeft: theme.spacing(8),
  },
  badge: {
    opacity: 0.45,
    '&:hover': {
      opacity: 1,
      transition: theme.transitions.create(['opacity'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
      }),
    },
  },
  badgeShift: {},
  tabs: {
    maxWidth: `calc(100vw - ${theme.spacing(7) + 1}px)`,
  },
  tabsOpen: {
    maxWidth: `calc(100vw - ${mainWdith}px)`,
  },
  sumRMButton: {
    marginRight: theme.spacing(3),
    color: '#112896',
    borderColor: '#112896',
    textTransform: 'none',
  },
  sumRMLabel: {
    marginRight: theme.spacing(1),
  },
}));
