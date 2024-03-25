import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  stepper: {
    padding: 0,
    marginBottom: theme.spacing(2),
    backgroundColor: theme.palette.background.default,
    '& span, .MuiStepContent-root': {
      border: 0,
    },
  },
  labelContainer: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: '15%',
  },
  label: {
    display: 'flex',
    alignItems: 'center',
  },
  content: {
    flexGrow: 1,
  },
  step: {
    display: 'flex',
    alignItems: 'start',
  },
  editIcon: {
    marginLeft: theme.spacing(1),
    fontSize: 'medium',
    opacity: 0.7,
    '&:hover': {
      opacity: 1,
      cursor: 'pointer',
    },
  },
}));
