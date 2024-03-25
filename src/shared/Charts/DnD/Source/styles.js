import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    padding: theme.spacing(2),
    background: (props) => (props.isDragging ? '#eee' : '#ffffff'),
    left: 0,
    marginBottom: theme.spacing(1),
    boxShadow: theme.shadows[2],
  },
  header: {
    marginBottom: theme.spacing(2),
  },
  label: {
    color: (props) => (props.isDragging ? '#eee' : 'inherit'),
  },
  value: {
    color: (props) => (props.isDragging ? '#eee' : 'rgba(0, 0, 0, 0.54)'),
  },
}));
