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
  const [debouncedSearch, setDebouncedSearch] = React.useState(value || '');
  const [open, setOpen] = React.useState(null);
  const [allUsers, setAllUsers] = React.useState([]);
  const [offset, setOffset] = React.useState(0);
  const [hasMore, setHasMore] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(false);
  const listRef = React.useRef(null);

  const PAGE_SIZE = 50;

  const filter = (item) => {
    if (!textValue) return true;
    const searchText = textValue.toString().toLowerCase();
    return item.username.toLowerCase().includes(searchText);
  };

  React.useEffect(() => {
    if (!value) setTextValue(value);
  }, [value]);

  React.useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(textValue || ''), 300);
    return () => clearTimeout(t);
  }, [textValue]);

  React.useEffect(() => {
    setAllUsers([]);
    setOffset(0);
    setHasMore(true);
  }, [debouncedSearch]);

  const vars = React.useMemo(
    () => ({ search: debouncedSearch, first: offset, max: PAGE_SIZE }),
    [debouncedSearch, offset]
  );
  const { data } = useSWR([query, vars], {
    onSuccess: (newData) => {
      if (newData?.users) {
        setIsLoading(false);
        if (offset === 0) {
          setAllUsers(newData.users);
        } else {
          setAllUsers((prev) => [...prev, ...newData.users]);
        }
        if (newData.users.length < PAGE_SIZE) {
          setHasMore(false);
        }
      }
    },
  });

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
    if (custom) return onChange(allUsers.find((u) => u.username === v));
    onChange({ target: { value: v } });
  };

  const filterDuplicate = (item, index, arr) => {
    const oldIndex = arr.findIndex((a) => a.id === item.id);
    if (oldIndex === index) return true;
    return false;
  };

  const handleScroll = (e) => {
    const element = e.target;
    const bottom = element.scrollHeight - element.scrollTop <= element.clientHeight + 50;
    
    if (bottom && hasMore && !isLoading) {
      setIsLoading(true);
      setOffset((prev) => prev + PAGE_SIZE);
    }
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
            error={touched && Boolean(errors)}
            style={{ width: '100%', marginBottom: 10 }}
            onChange={handleChange}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
          />
        </div>
        {hint && <Hint title={hint} select />}
      </div>
      <Collapse in={open} unmountOnExit>
        <Paper className={classes.users} ref={listRef} onScroll={handleScroll}>
          <List component="div" disablePadding>
            {allUsers.filter(filterDuplicate).filter(filter).map((item) => {
              const firstName = item.firstName || '';
              const lastName = item.lastName || '';
              const fullName = `${firstName} ${lastName}`.trim();
              const displayName = fullName || item.username;
              return (
                <ListItem key={`user.${item.id}`} component="div" button onClick={() => handleClick(item.username)}>
                  <ListItemText primary={displayName} />
                </ListItem>
              );
            })}
            {isLoading && (
              <ListItem>
                <ListItemText primary="Загрузка..." style={{ textAlign: 'center', color: '#999' }} />
              </ListItem>
            )}
          </List>
        </Paper>
      </Collapse>
    </div>
  );
};

export default UserInput;
