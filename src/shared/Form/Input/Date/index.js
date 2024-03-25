import { KeyboardDatePicker } from '@material-ui/pickers';
import moment from 'moment';
import React, { useState } from 'react';

import Hint from '../Hint';
import Label from '../RequireLabel';

const DateInput = ({
  label,
  helperText,
  id,
  onChange = () => {},
  // touched,
  errors,
  value,
  require,
  disabled,
  dateFormat = 'DD.MM.YYYY HH:mm',
  minDate,
  minDateOff = false,
  hint,
}) => {
  const [elementError, setElementError] = useState(null);
  let content = <div>Loading</div>;

  if (minDateOff) {
    dateFormat = 'YYYY-MM-DD';
  }

  if (!minDate) {
    minDate = new Date();
    minDate.setHours(0);
    minDate.setMinutes(0);
  }

  const dateInputProps = {};
  if (!minDateOff) dateInputProps.minDate = minDate;

  const handleChange = (date) => {
    onChange({
      target: { value: date ? date.format(dateFormat).toString() : date },
    });
  };

  if (id)
    content = (
      <KeyboardDatePicker
        autoOk
        error={errors || elementError}
        onError={(e) => (e ? setElementError(e) : setElementError(null))}
        variant="inline"
        inputVariant="outlined"
        InputAdornmentProps={{ position: 'start' }}
        label={<Label label={label} require={require} />}
        format={dateFormat}
        value={value && moment(value, dateFormat)}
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

export default DateInput;
