import { Typography, IconButton, List, ListItem, ListItemText, ListItemIcon } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { Add, Delete } from '@material-ui/icons';
import React from 'react';

const useStyles = makeStyles((theme) => ({
  root: {},
  rootError: {
    border: '1px solid #FF5722',
    color: '#FF5722',
  },
  iconError: {
    color: '#FF5722',
  },
  label: {
    textTransform: 'none',
    ...theme.typography.body2,
  },
  footer: {
    margin: theme.spacing(1, 1.5),
  },
  input: {
    display: 'none',
  },
}));

const FIleInput = ({ value, onChange = () => {}, label, helperText, id, touched, errors, require, requireClass }) => {
  const classes = useStyles();
  const [file, setFile] = React.useState(value ? { name: value } : null);

  const selectFile = (e) => {
    setFile(e.target.files[0]);
    onChange({ target: { value: e.target.files[0] } });
  };
  const deleteFile = () => {
    setFile(null);
    onChange({ target: { value: null } });
    try {
      document.getElementById(`${id}.upload.button.file`).value = null;
    } catch (e) {}
  };

  return (
    <div>
      <input className={classes.input} id={`${id}.upload.button.file`} type="file" onChange={selectFile} />
      <List component="div" className={`${classes.root} ${touched && Boolean(errors) && classes.rootError}`}>
        <ListItem component="div">
          <ListItemIcon>
            <label htmlFor={`${id}.upload.button.file`}>
              <IconButton component="span">
                <Add className={`${touched && Boolean(errors) && classes.iconError}`} />
              </IconButton>
            </label>
          </ListItemIcon>
          <ListItemText
            disableTypography
            primary={
              <div style={{ display: 'flex', width: '100%' }}>
                <Typography variant="body1" component="div">
                  <div>
                    {label}
                    <span className={requireClass}>{require ? ' *' : ''}</span>
                  </div>
                </Typography>
              </div>
            }
            secondary={
              <Typography variant="caption" component="div" dangerouslySetInnerHTML={{ __html: helperText }} />
            }
          />
        </ListItem>
        {file && (
          <ListItem key={`file.${file.name}`}>
            <ListItemText primary={file.name} />
            <ListItemIcon>
              <IconButton onClick={deleteFile}>
                <Delete />
              </IconButton>
            </ListItemIcon>
          </ListItem>
        )}
      </List>
    </div>
  );
};

export default FIleInput;
