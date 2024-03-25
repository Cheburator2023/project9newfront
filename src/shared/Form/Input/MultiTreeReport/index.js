import { List, ListItem, ListItemText, ListItemIcon, IconButton, Checkbox } from '@material-ui/core';
import { ExpandMore, ExpandLess } from '@material-ui/icons';
import clsx from 'clsx';
import React from 'react';

import useStyles from './styles';
import { trasformData } from './transform';

import Hint from '../Hint';
import Label from '../RequireLabel';

const TreeViewer = (data) => {
  const classes = useStyles();
  const [selected, setSelected] = React.useState([]);
  const [expand, setExpand] = React.useState([]);
  const [showItems, setShowItems] = React.useState(false);

  React.useEffect(() => {
    setSelected(data.value);
  }, [data.value]);

  const handleChange = (select) => {
    const selectedValues = !selected.includes(select) ? [...selected, select] : selected.filter((s) => s !== select);
    setSelected(selectedValues);
    data.onChange({ target: { value: selectedValues } });
  };

  const handleExpand = (v) =>
    setExpand(
      expand.filter((item) => item.id === v.id).length > 0
        ? expand.filter((item) => !(item.id === v.id || item.parent === v.id))
        : expand.concat(v),
    );

  const primary = selected.length
    ? selected
        .sort((a, b) => a - b)
        .map((item) => data.values.find((v) => v.value === item).label)
        .join('::')
    : data.helperText;

  const secondary = selected.length ? data.helperText : data.label;

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <List
        component="div"
        disablePadding
        classes={{
          root: clsx(classes.root, {
            [classes.error]: data.touched && Boolean(data.errors),
          }),
        }}
      >
        <ListItem button component="div" onClick={() => setShowItems(!showItems)}>
          <ListItemText primary={<Label label={primary} require={data.require} />} secondary={secondary} />
          <ListItemIcon>
            <IconButton onClick={() => setShowItems(!showItems)}>
              {showItems ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          </ListItemIcon>
        </ListItem>
        <List component="div" disablePadding classes={{ root: classes.list }}>
          {showItems
            ? trasformData(data)
                .data.filter((item) => !item.parent || expand.filter((e) => e.id === item.parent).length > 0)
                .map((item) => (
                  <ListItem
                    key={item.id}
                    component="div"
                    style={{
                      padding: 0,
                      paddingLeft: 20 + item.select.length * 20,
                      userSelect: 'none',
                      color: false ? 'rgba(0,0,0,0.1)' : 'rgba(0,0,0,1)',
                      pointerEvents: 'auto',
                    }}
                  >
                    <ListItemIcon>
                      <Checkbox
                        name={`${item.id}`}
                        tabIndex={-1}
                        disableRipple
                        inputProps={{
                          'aria-labelledby': item.label,
                        }}
                        checked={selected.includes(item.id)}
                        onChange={() => handleChange(item.id)}
                      />
                    </ListItemIcon>
                    <ListItemText primary={item.label} />
                    {item.children && (
                      <IconButton onClick={() => handleExpand(item)}>
                        {!expand[item.id] ? <ExpandMore /> : <ExpandLess />}
                      </IconButton>
                    )}
                  </ListItem>
                ))
            : null}
        </List>
      </List>
      {data.hint && <Hint title={data.hint} select />}
    </div>
  );
};

export default TreeViewer;
