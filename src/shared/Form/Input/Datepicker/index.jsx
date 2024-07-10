import { ru } from 'date-fns/locale';
import React from 'react';
import ReactDatePicker, { registerLocale } from 'react-datepicker';

import useStyles from './styles';

registerLocale('ru', ru);

export function DatePicker({
  id,
  date = [null, null],
  minDate,
  maxDate,
  label,
  onChange,
  selected = null,
  isClearable = false,
  selectsRange = false,
  disabled = false,
  customInput = null
}) {
  const startDate = selectsRange ? date[0] : null;
  const endDate = selectsRange ? date[1] : null;

  const classes = useStyles();

  return (
    <label htmlFor={id}>
      { label && <span className={classes.label}>{label}</span> }
      <ReactDatePicker
        id={id}
        popperModifiers={[
          {
            name: 'arrow',
            options: { padding: 24 },
          },
        ]}
        className={classes.datePicker}
        disabled={disabled}
        selectsRange={selectsRange}
        dateFormat="dd.MM.yyyy"
        locale="ru"
        startDate={startDate}
        selected={selected}
        endDate={endDate}
        minDate={minDate}
        maxDate={maxDate}
        onChange={onChange}
        isClearable={isClearable}
        customInput={customInput}
      />
    </label>
  );
}
