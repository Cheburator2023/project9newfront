import { TextField } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import React from 'react';

import Hint from '../Hint';
import Label from '../RequireLabel';

const style = makeStyles((theme) => ({
  input: {
    paddingTop: theme.spacing(3),
  },
}));

const TextInput = (props) => {
  const classes = style();

  const error = props.touched && Boolean(props.errors);
  const errorText = error ? `${props.errors} ${props.helperText ? '| ' : ' '}` : '';

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <div style={{ width: '100%' }}>
        <TextField
          variant="outlined"
          id={props.id}
          label={<Label {...props} />}
          value={props.value}
          onChange={props.onChange}
          onBlur={props.onBlur}
          disabled={props.disabled}
          type="text"
          helperText={`${errorText}${props.helperText || ''}`}
          error={error}
          style={{ width: '100%' }}
          InputProps={{
            classes: (props.label || '').toString().length > 40 ? classes : {},
          }}
        />
      </div>
      {props.hint && <Hint title={props.hint} select />}
    </div>
  );
};

export default TextInput;
