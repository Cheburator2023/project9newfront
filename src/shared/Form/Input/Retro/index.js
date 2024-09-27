import { Button, Grid, Paper, Typography } from '@material-ui/core';
import { KeyboardDatePicker } from '@material-ui/pickers';
import moment from 'moment';
import React from 'react';

import useStyles from './style';

import Modal from '../../../Modal';

import Hint from '../Hint';
import Label from '../RequireLabel';

const DateInput = ({
  label,
  helperText,
  id,
  onChange = () => {},
  // touched,
  // errors,
  value,
  disabled,
  hint,
  require,
}) => {
  const classes = useStyles();
  const [dateApprove, setDateApprove] = React.useState(null);

  let content = <div>Loading</div>;

  const minDate = new Date();
  minDate.setHours(0);
  minDate.setMinutes(0);

  const handleChange = (date) => {
    if (!date) {
      onChange({ target: { value: '' } });
      return;
    }

    if (moment(minDate).diff(date, 'seconds') > 0) {
      setDateApprove(date);
      return;
    }
    onChange({ target: { value: date.format('DD.MM.YYYY HH:mm').toString() } });
  };

  const handleApprove = () => {
    onChange({ target: { value: dateApprove.format('DD.MM.YYYY HH:mm').toString() } });
    setDateApprove(null);
  };

  if (id) {
    content = (
      <KeyboardDatePicker
        autoOk
        variant="inline"
        inputVariant="outlined"
        InputAdornmentProps={{ position: 'start' }}
        label={<Label label={label} require={require} />}
        format="DD.MM.YYYY HH:mm"
        value={moment(value, 'DD.MM.YYYY HH:mm')}
        disabled={disabled}
        helperText={helperText}
        onChange={handleChange}
        style={{
          width: '100%',
          marginBottom: 10,
        }}
      />
    );
  }

  return (
    <div>
      <Modal open={dateApprove} handleClose={() => setDateApprove(null)}>
        <Paper className={classes.modal}>
          <Typography className={classes.title}>Вы вводите дату прошлого периода! Подтвердить?</Typography>
          <Grid container className={classes.buttonContainer}>
            <Button color="primary" variant="contained" onClick={handleApprove}>
              Подтвердить
            </Button>
            <Button variant="contained" color="secondary" onClick={() => setDateApprove(null)}>
              Закрыть
            </Button>
          </Grid>
        </Paper>
      </Modal>
      <div style={{ display: 'flex', width: '100%' }}>
        <div style={{ width: '100%' }}>{content}</div>
        {hint && <Hint title={hint} select />}
      </div>
    </div>
  );
};

export default DateInput;
