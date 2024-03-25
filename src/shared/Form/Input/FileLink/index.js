import { IconButton, Typography, List, ListItem, ListItemIcon, ListItemText, Menu, MenuItem } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { Add, AttachFile, Link } from '@material-ui/icons';
import React from 'react';

import Hint from './FileLinkHint';
import Value from './Value';

import Label from '../RequireLabel';

const style = makeStyles((theme) => ({
  root: {
    display: 'flex',
  },
  text: {
    width: '100%',
    border: `2px solid ${theme.palette.grey[400]}`,
  },
}));

const FileLinkInput = (props) => {
  const classes = style();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [formValue, setFormValue] = React.useState(props.value ? props.value : null);

  const addLinkValue = (e) => {
    const newValue = { type: 'link', content: { name: e ? e.target.value : '' } };
    try {
      document.getElementById(`${props.id}.upload.button.file`).value = null;
    } catch (error) {
      console.log(error);
    }

    setAnchorEl(null);
    setFormValue(newValue);
    props.onChange({ target: { value: newValue } });
  };

  const selectFile = (e) => {
    const newValue = { type: 'file', content: e.target.files[0] };

    setAnchorEl(null);
    setFormValue(newValue);
    props.onChange({ target: { value: newValue } });
  };

  return (
    <div>
      <Menu anchorEl={anchorEl} keepMounted open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
        <label htmlFor={`${props.id}.upload.button.file`}>
          <MenuItem>
            <ListItemIcon>
              <AttachFile fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Загрузить файл" />
          </MenuItem>
        </label>
        <MenuItem onClick={() => addLinkValue()}>
          <ListItemIcon>
            <Link fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Прикрепить ссылку" />
        </MenuItem>
      </Menu>
      <input style={{ display: 'none' }} id={`${props.id}.upload.button.file`} type="file" onChange={selectFile} />
      <div className={classes.root}>
        <List component="div" className={classes.text} disablePadding>
          <ListItem component="div">
            <ListItemIcon>
              <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                <Add className={`${props.touched && Boolean(props.errors) && props.requireClass}`} />
              </IconButton>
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
                <Typography variant="caption" component="div" dangerouslySetInnerHTML={{ __html: props.helperText }} />
              }
            />
          </ListItem>
          <ListItem component="div">
            {formValue && (
              <Value
                id={props.id}
                setError={props.setError}
                errors={props.errors}
                touched={props.touched}
                data={formValue}
                pattern={props.pattern}
                onDelete={() => {
                  setFormValue(null);
                  props.onChange({ target: { value: null } });
                  try {
                    document.getElementById(`${props.id}.upload.button.file`).value = null;
                  } catch (e) {}
                }}
                onChange={addLinkValue}
                onBlur={props.onBlur}
              />
            )}
          </ListItem>
        </List>
        {props.hint && (
          <Hint title={props.hint} errors={props.errors} isValue={!!(formValue && formValue.content.name)} />
        )}
      </div>
    </div>
  );
};

export default FileLinkInput;
