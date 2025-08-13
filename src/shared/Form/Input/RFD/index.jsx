import React, { useState, useEffect } from 'react';
import { TextField } from '@material-ui/core';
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
  const [isActive, setIsActive] = useState(false);

  // Initialize state based on current value
  useEffect(() => {
    const rawValue = props.value;
    let value = '';

    // Coerce supported primitives to string; ignore other types
    if (rawValue !== undefined && rawValue !== null) {
      if (typeof rawValue === 'string' || typeof rawValue === 'number') {
        value = String(rawValue).trim();
      }
    }

    if (value && value !== 'Нет') {
      // Extract number from "RFD-123" format
      const match = value.match(/^RFD-(\d+)$/);
      if (match) {
        setRfdNumber(match[1]);
        setIsActive(true);
      } else {
        const numberPart = String(value)
          .replace(/^RFD-/, '')
          .replace(/[^0-9]/g, '');
        setRfdNumber(numberPart);
        setIsActive(!!numberPart);
      }
    } else {
      setRfdNumber('');
      setIsActive(false);
    }
  }, [props.value]);

  // Handle input change
  const handleInputChange = (event) => {
    const value = event.target.value || '';
    
    // Remove "RFD-" prefix if user types it
    let cleanValue = value.replace(/^RFD-/, '');
    
    // Only allow numbers
    const numbersOnly = cleanValue.replace(/[^0-9]/g, '');
    setRfdNumber(numbersOnly);
    
    // Set active state based on whether there are numbers
    const hasNumbers = numbersOnly.length > 0;
    setIsActive(hasNumbers);
    
    // Update parent with appropriate value
    if (props.onChange) {
      const fullValue = hasNumbers ? `RFD-${numbersOnly}` : '';
      const syntheticEvent = {
        target: { value: fullValue, name: props.id }
      };
      props.onChange(syntheticEvent);
    }
  };

  // Handle focus - activate if user starts typing
  const handleFocus = () => {
    if (!isActive && rfdNumber.length === 0) {
      setIsActive(true);
    }
  };

  // Handle blur - deactivate if empty
  const handleBlur = () => {
    if (!rfdNumber || !rfdNumber.trim()) {
      setIsActive(false);
      if (props.onChange) {
        const syntheticEvent = {
          target: { value: 'Нет', name: props.id }
        };
        props.onChange(syntheticEvent);
      }
    }
  };

  const error = props.touched && Boolean(props.errors);
  const errorText = error ? `${props.errors} ${props.helperText ? '| ' : ' '}` : '';

  // Determine display value and placeholder
  const normalizedPropValue = (() => {
    const rawValue = props.value;
    if (rawValue === undefined || rawValue === null) return '';
    if (typeof rawValue === 'string' || typeof rawValue === 'number') return String(rawValue).trim();
    return '';
  })();

  const displayValue = isActive
    ? `RFD-${rfdNumber || ''}`
    : normalizedPropValue === 'Нет'
    ? 'Нет'
    : '';
  const placeholder = isActive ? 'RFD-' : 'Нет';

  return (
    <div className={classes.container}>
      <div className={classes.textField}>
        <TextField
          variant="outlined"
          id={`${props.id}-number`}
          label={<Label {...props} />}
          value={displayValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={props.disabled}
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
  );
};

export default RFDInput; 