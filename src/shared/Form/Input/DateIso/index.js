import { KeyboardDatePicker } from '@material-ui/pickers';
import moment from 'moment';
import React from 'react';

import Hint from '../Hint';
import Label from '../RequireLabel';

const DateIsoInput = ({
  label,
  helperText,
  id,
  onChange = () => {},
  value,
  require,
  disabled,
  minDateOff = false,
  hint,
}) => {
  const displayFormat = 'YYYY-MM-DD HH:mm';
  let content = <div>Loading</div>;

  const minDate = new Date();
  minDate.setHours(0);
  minDate.setMinutes(0);

  const dateInputProps = {};
  if (!minDateOff) dateInputProps.minDate = minDate;

  const handleChange = (date) => {
    onChange({
      target: { value: date ? date.format('YYYY-MM-DDTHH:mm:ss+03:00').toString() : date },
    });
  };

  if (id)
    content = (
      <KeyboardDatePicker
        autoOk
        variant="inline"
        inputVariant="outlined"
        InputAdornmentProps={{ position: 'start' }}
        label={<Label label={label} require={require} />}
        format={displayFormat}
        value={moment(value, displayFormat)}
        disabled={disabled}
        helperText={helperText}
        onChange={handleChange}
        {...dateInputProps}
        style={{
          width: '100%',
          marginBottom: 10,
        }}
      />
    );
  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <div style={{ width: '100%' }}>{content}</div>
      {hint && <Hint title={hint} select />}
    </div>
  );
};

export default DateIsoInput;
