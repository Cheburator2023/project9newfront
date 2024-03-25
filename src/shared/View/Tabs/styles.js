import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    display: 'flex',
    overflowX: 'auto',
    width: '100%',
  },
  btn: {
    minWidth: 200,
    padding: theme.spacing(1, 3),
    transition: theme.transitions.create(['borderBottom'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  btnSelected: {
    fontWeight: 600,
    borderBottom: `4px solid ${theme.palette.primary.main}`,
    color: theme.palette.primary.main,
  },
  label: {
    wordWrap: 'n',
  },
}));
