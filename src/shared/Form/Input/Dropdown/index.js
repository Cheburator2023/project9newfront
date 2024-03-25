import { FormControl, Select, MenuItem, FormHelperText, InputLabel } from '@material-ui/core';
import React from 'react';

import Hint from '../Hint';
import Label from '../RequireLabel';

const Dropdown = ({
  value,
  onChange = () => {},
  onBlur = () => {},
  label,
  helperText,
  id,
  values,
  defaultValue,
  multiple = false,
  disabled = false,
  errors,
  touched,
  require,
  hint = null,
}) => {
  const labelId = `form-label-${id}`;
  const InputProps = {};
  if (hint) InputProps.endAdornment = <Hint title={hint} />;

  const errorText = errors ? `${errors} ${helperText ? '| ' : ' '}` : '';

  return (
    <div style={{ display: 'flex', alignItems: 'flex-start' }}>
      <FormControl error={errors} variant="outlined" style={{ width: '100%' }}>
        <InputLabel id={labelId}>
          <Label label={label} require={require} />
        </InputLabel>
        <Select
          labelId={labelId}
          value={value}
          defaultValue={defaultValue}
          id={id}
          disabled={disabled}
          label={label}
          onChange={onChange}
          onBlur={onBlur}
          required={Boolean(require)}
          error={touched && Boolean(errors)}
          multiple={multiple}
        >
          {values.map((v) => (
            <MenuItem
              key={`value-${id}-${v.value}`}
              value={v.value}
              onClick={() => {
                if (value === v.value) onChange({ target: { value: '' } });
              }}
            >
              {v.label}
            </MenuItem>
          ))}
        </Select>
        <FormHelperText>{`${errorText}${helperText || ''}`}</FormHelperText>
      </FormControl>
      {hint && <Hint title={hint} select />}
    </div>
  );
};

export default Dropdown;
