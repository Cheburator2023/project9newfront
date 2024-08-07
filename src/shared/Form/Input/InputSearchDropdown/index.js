import { TextField, Collapse, Paper, List, ListItem, ListItemText } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import React, { useState, useEffect, useCallback, useMemo } from 'react';

import Hint from '../Hint';
import Label from '../RequireLabel';

const useStyles = makeStyles(() => ({
  root: {},
  users: ({ hint }) => ({
    position: 'absolute',
    top: 56,
    left: 0,
    zIndex: 10,
    maxHeight: 400,
    overflowY: 'auto',
    right: hint ? 48 : 0,
  }),
}));

const InputSearchDropdown = ({
                               value,
                               onChange = () => {
                               },
                               label,
                               helperText,
                               values = [],
                               id,
                               touched,
                               errors,
                               require,
                               disabled = false,
                               hint = null,
                             }) => {
  const classes = useStyles({ hint });
  const [textValue, setTextValue] = useState(value);
  const [open, setOpen] = useState(false);

  const filter = useCallback((item) => item.label.includes(textValue), [textValue]);
  const filteredValues = useMemo(() => values.filter(filter), [values, filter]);

  useEffect(() => {
    if (!value) setTextValue(value);
  }, [value]);

  useEffect(() => {
    if (!open && filteredValues.length === 0) {
      onChange({ target: { value: '' } })
    };
  }, [open]);

  const handleClick = (v) => {
    const newValue = textValue === v.label ? '' : v.value;

    setTextValue(v.label);
    onChange({ target: { value: newValue } });
  };

  return (
    <div style={ { position: 'relative' } }>
      <div style={ { display: 'flex', width: '100%' } }>
        <TextField
          label={ <Label label={ label } require={ require }/> }
          variant="filled"
          value={ textValue }
          autoComplete="off"
          id={ id }
          name={ id }
          disabled={ disabled }
          helperText={ helperText }
          error={ touched && Boolean(errors) }
          fullWidth
          onChange={ (e) => setTextValue(e.target.value) }
          onFocus={ () => setOpen(true) }
          onBlur={ () => setOpen(false) }
          style={ { marginBottom: 10 } }
        />
        { hint && <Hint title={ hint } select/> }
      </div>
      <Collapse in={ open } unmountOnExit>
        <Paper className={ classes.users }>
          <List component="div" disablePadding>
            { filteredValues.length === 0 ? (
              <ListItem>
                <ListItemText primary="Ничего не найдено"/>
              </ListItem>
            ) : (
              filteredValues.map((v) => (
                <ListItem
                  key={ `value-${ id }-${ v.value }` }
                  button
                  onClick={ () => handleClick(v) }
                >
                  <ListItemText primary={ v.label }/>
                </ListItem>
              ))
            ) }
          </List>
        </Paper>
      </Collapse>
    </div>
  );
};

export default InputSearchDropdown;
