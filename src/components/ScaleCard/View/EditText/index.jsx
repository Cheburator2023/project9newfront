import { Typography, ListItem, ListItemText, TextField, Button, ClickAwayListener, Box } from '@material-ui/core';
import { Check, Close } from '@material-ui/icons';
import React, { useState, useEffect } from 'react';

import useStyles from './styles';

export function EditText({
  text = 'Example .Some text.',
  // Change callback
  mutate = async () => true,
  enterEvent = true,
  variant = 'body1',
  required = false,
  editable = true,
}) {
  const classes = useStyles();
  const [value, setValue] = useState(text);
  const [inputValue, setInputValue] = useState(text);
  const [edit, setEdit] = useState(null);

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  useEffect(() => {
    setValue(text);
    setInputValue(text);
  }, [text]);

  // Save change
  const handleSave = () =>
    mutate(inputValue)
      .then((result) => {
        if (result) {
          setValue(inputValue);
          setEdit(null);
          return;
        }
        throw new Error('Cannot update text.');
      })
      .catch((e) => {
        alert(e.message);
      });

  // Cancel change
  const handleClose = () => {
    setInputValue(value);
    setEdit(null);
  };

  // Enter press
  const handleKeyPress = (e) => {
    if (!enterEvent) return;
    // 13 - Enter
    if (e.charCode === 13) handleSave();
  };

  if (!edit)
    return (
      <ListItem
        component="div"
        classes={{
          root: classes.root,
        }}
        button={editable}
        onClick={() => setEdit(editable)}
      >
        <ListItemText
          disableTypography
          primary={
            <Box fontWeight="fontWeightRegular" fontSize="body1.fontSize" component="div">
              {value.split('\n').map((t, i) => (
                <div key={`text.line.${i}.${t}`} style={{ padding: !t ? '5px 0' : 0 }}>
                  <Typography variant={variant}>{t}</Typography>
                </div>
              ))}
            </Box>
          }
        />
      </ListItem>
    );

  return (
    <div className={classes.form}>
      <ClickAwayListener onClickAway={handleClose}>
        <TextField
          data-test-id="scaleNameFieldWrapper"
          inputProps={{
            'data-test-id': 'scaleNameField',
          }}
          variant="outlined"
          value={inputValue}
          onChange={handleChange}
          className={classes.form}
          autoFocus
          onKeyPress={handleKeyPress}
          multiline
          error={required && inputValue === ''}
        />
      </ClickAwayListener>
      <div className={classes.action}>
        <div className={classes.grow} />
        <div>
          {(required && inputValue === '') ||
            (inputValue !== text && (
              <Button data-test-id="saveValueButton" variant="contained" className={classes.btn} onClick={handleSave}>
                <Check />
              </Button>
            ))}
          <Button data-test-id="cancelEditButton" variant="contained" className={classes.btn} onClick={handleClose}>
            <Close />
          </Button>
        </div>
      </div>
    </div>
  );
}
