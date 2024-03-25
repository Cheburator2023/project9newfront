import { TextField } from '@material-ui/core';
import React from 'react';

import Hint from '../Hint';
import Label from '../RequireLabel';

const TextInput = (props) => {
  const error = props.touched && Boolean(props.errors);
  const errorText = error ? `${props.errors} ${props.helperText ? '|' : ''}` : '';
  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <div style={{ width: '100%' }}>
        <TextField
          variant="filled"
          id={props.id}
          label={<Label {...props} />}
          value={props.value}
          onChange={props.onChange}
          onBlur={props.onBlur}
          disabled={props.disabled}
          type="text"
          helperText={`${errorText} ${props.helperText || ''}`}
          error={error}
          style={{ width: '100%' }}
        />
      </div>
      {props.hint && <Hint title={props.hint} select />}
    </div>
  );
};

export default TextInput;
