import { makeStyles } from '@material-ui/core/styles';

export default makeStyles(() => ({
  datePicker: {
    color: 'hsl(0, 0%, 20%)',
    border: '1px solid hsl(0, 0%, 80%)',
    borderRadius: '4px',
    padding: '9px 8px',
    boxSizing: 'border-box',
    width: '100%',
    fontSize: '14px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    cursor: 'pointer',
  },
}));
