import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  descInfo: {
    marginBottom: theme.spacing(2),
  },
  modelInfo: {
    height: 400,
  },
  metaInfo: {
    padding: theme.spacing(1, 2),
    background: theme.palette.grey[200],
    maxHeight: 700,
    overflow: 'auto',
  },
  secondInfo: {
    borderLeft: `1px solid ${theme.palette.grey[200]}`,
  },
}));
