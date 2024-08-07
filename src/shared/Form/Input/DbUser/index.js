import { TextField, Collapse, Paper, List, ListItem, ListItemText } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import React from 'react';
import useSWR from 'swr';

import query from './query';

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

const UserInput = ({
  value,
  onChange = () => {},
  label,
  helperText,
  context = ['mipm'],
  id,
  touched,
  errors,
  require,
  disabled = false,
  custom = false,
  hint = null,
}) => {
  const classes = useStyles({ hint });
  const [textValue, setTextValue] = React.useState(value);
  const [open, setOpen] = React.useState(null);

  const filter = (item) => `${item.username}`.toLowerCase().split(textValue.toString().toLowerCase()).length > 1;

  React.useEffect(() => {
    if (!value) setTextValue(value);
  }, [value]);

  const vars = React.useMemo(() => ({ groups: context }), [context]);
  const { data } = useSWR([query, vars]);

  const handleChange = (e) => {
    const v = e.target.value;
    setTextValue(v);
    if (custom)
      return onChange({
        username: v,
        group: context[0],
      });
    onChange({ target: { value: v } });
  };

  const handleClick = (v) => {
    setTextValue(v);
    if (custom) return onChange(data.users.find((u) => u.username === v));
    onChange({ target: { value: v } });
  };

  const filterDuplicate = (item, index, arr) => {
    const oldIndex = arr.findIndex((a) => a.id === item.id);
    if (oldIndex === index) return true;
    return false;
  };

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', width: '100%' }}>
        <div style={{ width: '100%' }}>
          <TextField
            label={<Label label={label} require={require} />}
            variant="filled"
            value={textValue}
            autoComplete="off"
            id={id}
            name={id}
            disabled={disabled}
            helperText={helperText}
            error={(touched && Boolean(errors)) || (require && !value)}
            style={{ width: '100%', marginBottom: 10 }}
            onChange={handleChange}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
          />
        </div>
        {hint && <Hint title={hint} select />}
      </div>
      <Collapse in={open} unmountOnExit>
        <Paper className={classes.users}>
          <List component="div" disablePadding>
            {(data && data.users ? data.users.filter(filterDuplicate) : []).filter(filter).map((item) => (
              <ListItem key={`user.${item.id}`} component="div" button onClick={() => handleClick(item.username)}>
                <ListItemText primary={`${item.username}`} />
              </ListItem>
            ))}
          </List>
        </Paper>
      </Collapse>
    </div>
  );
};

export default UserInput;
