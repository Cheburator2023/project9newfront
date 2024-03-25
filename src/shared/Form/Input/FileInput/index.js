import { IconButton, List, ListItem, ListItemIcon, ListItemText, Typography } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { AttachFile, Delete } from '@material-ui/icons';
import { useEffect, useState } from 'react';

import Hint from '../Hint';
import Label from '../RequireLabel';

const style = makeStyles((theme) => ({
  input: {
    display: 'none',
  },
  root: {
    display: 'flex',
  },
  text: {
    width: '100%',
    border: `2px solid ${theme.palette.grey[400]}`,
  },
}));

const FileInput = (props) => {
  const classes = style();
  const { id, helperText, value, onChange, requireClass } = props;
  const inputId = `upload.file.btn.${id}`;

  const [file, setFile] = useState(value || null);

  useEffect(() => {
    if (!value && file) {
      setFile(null);
      onChange({ target: { value: null } });

      try {
        document.getElementById(inputId).value = null;
      } catch (e) {}
    }
  }, [value]);

  const selectFile = (e) => {
    const newValue = {
      type: 'file',
      content: e.target.files[0],
    };

    setFile(newValue);
    onChange({
      target: {
        value: newValue,
      },
    });
  };

  return (
    <div data-test-id="fileInputWrapper">
      <input id={inputId} className={classes.input} type="file" onChange={selectFile} />
      <div className={classes.root}>
        <List component="div" disablePadding className={classes.text}>
          <ListItem data-test-id="fileInputInfo">
            <ListItemIcon>
              <label htmlFor={inputId}>
                <IconButton component="span">
                  <AttachFile className={`${props.touched && Boolean(props.errors) && requireClass}`} />
                </IconButton>
              </label>
            </ListItemIcon>
            <ListItemText
              disableTypography
              primary={
                <div style={{ display: 'flex', width: '100%' }}>
                  <Typography variant="body1" component="div">
                    <Label {...props} />
                  </Typography>
                </div>
              }
              secondary={
                <Typography variant="caption" component="div" dangerouslySetInnerHTML={{ __html: helperText }} />
              }
            />
          </ListItem>
          {file && file.type === 'file' && (
            <ListItem data-test-id="fileInputItem">
              <ListItemText primary={file && file.content && file.content.name} />
              <ListItemIcon>
                <IconButton
                  onClick={() => {
                    setFile(null);
                    onChange({ target: { value: null } });
                    try {
                      document.getElementById(inputId).value = null;
                    } catch (e) {}
                  }}
                >
                  <Delete />
                </IconButton>
              </ListItemIcon>
            </ListItem>
          )}
          {file && file.type === 'value' && (
            <ListItem data-test-id="fileInputValue">
              <ListItemText primary={file.content.name} />
            </ListItem>
          )}
        </List>
        {props.hint && <Hint title={props.hint} select />}
      </div>
    </div>
  );
};

export default FileInput;
