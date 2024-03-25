import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    padding: theme.spacing(1, 1),
    background: (props) => {
      if (props.canDrop) {
        return props.isOverCurrent ? '#4791db' : '#A5D6A7';
      }

      return theme.palette.grey[300];
    },
    position: (props) => (props.first ? 'sticky' : 'block'),
    left: 0,
    boxShadow: (props) => (props.first ? theme.shadows[4] : theme.shadows[2]),
    maxHeight: 'calc(100vh - 230px)',
    minHeight: '220px',
    height: '100%',
    overflowY: 'auto',
  },
  dropZone: {
    height: '100%',
    position: 'relative',
    background: 'red',
  },
}));
