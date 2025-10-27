import React, { useState, useEffect } from 'react';
import { TextField, Checkbox } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';

import Hint from '../Hint';
import Label from '../RequireLabel';

const useStyles = makeStyles((theme) => ({
  container: {
    display: 'flex',
    width: '100%',
    alignItems: 'flex-start',
  },
  textField: {
    flex: 1,
  },
  input: {
    paddingTop: theme.spacing(3),
  },
}));

const RFDInput = (props) => {
  const classes = useStyles();
  const [rfdNumber, setRfdNumber] = useState('');
  const [isRfdEnabled, setIsRfdEnabled] = useState(false);

  useEffect(() => {
    const rawValue = props.value;
    const value =
      rawValue !== undefined && rawValue !== null && (typeof rawValue === 'string' || typeof rawValue === 'number')
        ? String(rawValue).trim()
        : '';
    
    if (value === 'Нет') {
      setRfdNumber('');
      setIsRfdEnabled(false);
    }
    else if (value === '' || value === 'RFD-') {
      setRfdNumber('');
      setIsRfdEnabled(true);
    }
    else if (value.startsWith('RFD-')) {
      const match = value.match(/^RFD-(\d+)$/);
      if (match) {
        setRfdNumber(match[1]);
        setIsRfdEnabled(true);
      } else {
        const numberPart = String(value).replace(/^RFD-/, '').replace(/[^0-9]/g, '');
        setRfdNumber(numberPart);
        setIsRfdEnabled(true);
      }
    }
  }, [props.value]);

  const handleCheckboxChange = (e) => {
    console.log('Checkbox clicked!', e.target.checked);
    const checked = e.target.checked;
    setIsRfdEnabled(checked);
    
    if (!checked) {
      setRfdNumber('');
      if (props.onChange) {
        const syntheticEvent = {
          target: { value: 'Нет', name: props.id }
        };
        props.onChange(syntheticEvent);
      }
    } else {
      if (props.onChange) {
        const syntheticEvent = {
          target: { value: '', name: props.id }
        };
        props.onChange(syntheticEvent);
      }
    }
  };

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    const cleanValue = inputValue.replace(/^RFD-/, '');
    const numericValue = cleanValue.replace(/[^0-9]/g, '');
    
    setRfdNumber(numericValue);
    
    if (props.onChange) {
      const fullValue = numericValue ? `RFD-${numericValue}` : '';
      const syntheticEvent = {
        target: { value: fullValue, name: props.id }
      };
      props.onChange(syntheticEvent);
    }
  };

  const handleBlur = () => {
    if (isRfdEnabled && !rfdNumber) {
      if (props.onChange) {
        const syntheticEvent = {
          target: { value: '', name: props.id }
        };
        props.onChange(syntheticEvent);
      }
    }
  };

  const displayValue = isRfdEnabled ? `RFD-${rfdNumber || ''}` : 'Нет';
  const placeholder = isRfdEnabled ? 'Введите номер (только цифры)' : 'Нет';
  const error = props.touched && Boolean(props.errors);
  const errorText = error ? `${props.errors}. ` : '';

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
        <Checkbox
          checked={isRfdEnabled}
          onChange={handleCheckboxChange}
          name={`${props.id}-checkbox`}
          color="primary"
        />
        <span style={{ userSelect: 'none' }}>
          Обязательный RFD
        </span>
      </div>
      
      <div className={classes.container}>
        <div className={classes.textField}>
          <TextField
            variant="outlined"
            id={`${props.id}-number`}
            label={<Label {...props} require={isRfdEnabled && props.require} />}
            value={displayValue}
            onChange={handleInputChange}
            onBlur={handleBlur}
            disabled={props.disabled || !isRfdEnabled}
            type="text"
            placeholder={placeholder}
            helperText={`${errorText}${props.helperText || 'Формат: RFD-XXXX (только цифры)'}`}
            error={error}
            style={{ width: '100%' }}
            InputProps={{
              classes: (props.label || '').toString().length > 40 ? classes.input : {},
            }}
          />
        </div>
        {props.hint && <Hint title={props.hint} select />}
      </div>
    </div>
  );
};

export default RFDInput;
