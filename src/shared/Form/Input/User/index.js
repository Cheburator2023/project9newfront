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
    overflowY: 'auto',
    maxHeight: 400,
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
    const fullName = `${item.firstName || ''} ${item.lastName || ''}`.toLowerCase();
    const email = (item.email || '').toLowerCase();
    const username = (item.username || '').toLowerCase();
    return fullName.includes(searchText) || email.includes(searchText) || username.includes(searchText);
  };

  React.useEffect(() => {
    if (!value) setTextValue(value);
  }, [value]);

  React.useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(textValue || ''), 300);
    return () => clearTimeout(t);
  }, [textValue]);

  // Сброс при изменении поиска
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

  // console.log(error)

  const handleClick = (v) => {
    setTextValue(v);
    if (custom) return onChange(allUsers.find((u) => u.username === v));
    onChange({ target: { value: v } });
  };

  /* React.useEffect(() => {
        if (data && !value && data.users.length && !custom) {
            const v = data.users[0].username
            setTextValue(v)
            onChange({ target: { value: v } })
        }
    }, [data]) */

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
            error={(touched && Boolean(errors)) || (require && !value)}
            style={{ width: '100%', marginBottom: 10 }}
            onChange={(e) => setTextValue(e.target.value)}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
          />
        </div>
        {hint && <Hint title={hint} select />}
      </div>
      <Collapse in={open} unmountOnExit>
        <Paper className={classes.users} ref={listRef} onScroll={handleScroll}>
          <List component="div" disablePadding>
            {allUsers
              .filter(filterDuplicate)
              .map((item) => {
                if (!item.email) item.email = '';
                if (!item.firstName) item.firstName = '';
                if (!item.lastName) item.lastName = '';
                return item;
              })
              .filter(filter)
              .map((item) => {
                const fullName = `${item.firstName} ${item.lastName}`.trim();
                const displayName = fullName || item.username;
                return (
                  <ListItem key={`user.${item.id}`} component="div" button onClick={() => handleClick(item.username)}>
                    <ListItemText primary={displayName} secondary={item.email} />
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
