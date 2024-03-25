import { makeStyles } from '@material-ui/core/styles';

export default makeStyles(() => ({
  root: {
    height: 700,
    position: 'relative',
  },
  bpmn: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  buttons: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  btn: {
    display: 'block',
    zIndex: 200,
  },
}));
