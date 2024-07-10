import { makeStyles } from '@material-ui/core/styles';

const styles = makeStyles((theme) => ({
  header: {
    background: theme.palette.grey[200],
  },
  buttonGroup: {
    display: 'flex'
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
  formControl: {
    minWidth: '148px'
  },
  cellRoot: {
    '&.helper-cell': {
      padding: '16px 14px 16px 0',
      position: 'relative',
      left: '-5px'
    }
  }
}));

export { styles };

