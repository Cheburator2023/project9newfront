import { TextField, FormControlLabel, Checkbox } from '@material-ui/core';
import React from 'react';

import Hint from '../Hint';
import Label from '../RequireLabel';

const TextInput = (props) => (
  <div>
    <FormControlLabel
      control={
        <Checkbox
          checked={props.value === props.default_value}
          onChange={(e) => {
            if (e.target.checked) props.onChange({ target: { value: props.default_value } });
          }}
          name={`${props.id}.check.default`}
        />
      }
      label={`${props.helperText}: ${props.default_value}`}
    />
    <div style={{ display: 'flex', width: '100%' }}>
      <div style={{ width: '100%' }}>
        <TextField
          variant="filled"
          id={props.id}
          label={<Label {...props} />}
          value={props.value}
          onChange={props.onChange}
          disabled={props.disabled}
          type="text"
          helperText={props.helperText}
          error={props.touched && Boolean(props.errors)}
          style={{ width: '100%' }}
          InputProps={props.InputProps || {}}
        />
      </div>
      {props.hint && <Hint title={props.hint} select />}
    </div>
  </div>
);

export default TextInput;
