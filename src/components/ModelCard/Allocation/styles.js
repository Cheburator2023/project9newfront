import { makeStyles } from '@material-ui/core/styles';

const allocationBaseStyles = makeStyles((theme) => ({
  root: props => ({
    display: 'flex',
    justifyContent: 'flex-start',
    background: props.error ? '#DA3832' : '#2196f3',
    margin: '8px 0 22px'
  }),
  svg: {
    fill: '#ffffff',
  },
  textPrimary: {
    color: '#ffffff',
  },
  textSecondary: {
    opacity: 0.76,
    color: '#ffffff',
  },
  header: {
    background: theme.palette.grey[200],
  },
  inputRoot: {
    '& .MuiOutlinedInput-root': {
      fontSize: '14px',
      '&.Mui-disabled': {
        background: '#F7F7F7'
      },
      '& .MuiOutlinedInput-input': {
        padding: '16px 12px'
      }
    }
  },
  cellRoot: {
    '&.helper-cell': {
      padding: '16px 14px 16px 0',
      position: 'relative',
      left: '-5px'
    }
  }
}));

const allocationHistoryStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(4),
    width: 700,
    maxWidth: 'calc(100vw - 100px)',
  },
  inline: {
    display: 'inline',
  },
}));

export { allocationBaseStyles, allocationHistoryStyles };

