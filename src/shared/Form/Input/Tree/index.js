import { List, ListItem, ListItemText, ListItemIcon, IconButton, Checkbox } from '@material-ui/core';
import { ExpandMore, ExpandLess, RadioButtonChecked, RadioButtonUncheckedOutlined } from '@material-ui/icons';
import React from 'react';

import useStyles from './styles';
import { trasformData } from './transform';

import Hint from '../Hint';
import Label from '../RequireLabel';

const TreeViewer = (data) => {
  const { multi } = data;
  const checkboxProps = !multi ? { checkedIcon: <RadioButtonChecked />, icon: <RadioButtonUncheckedOutlined /> } : {};

  const classes = useStyles();
  const [selected, setSelected] = React.useState([]);
  const [expand, setExpand] = React.useState({});
  const [showItems, setShowItems] = React.useState(false);

  React.useEffect(() => {
    setSelected(data.value || []);
  }, [data.value]);

  const handleChange = (select) => {
    // eslint-disable-next-line no-unused-expressions
    const newSelected = selected.includes(select[0]) ? select.slice(1) : select;
    setSelected(newSelected);

    data.onChange({ target: { value: newSelected } });

    const nextExpand = { ...expand };
    // eslint-disable-next-line array-callback-return
    Object.keys(nextExpand).map((i) => {
      nextExpand[i] = select.includes(+i);
    });
    setExpand({ ...nextExpand });
  };
  const handleExpand = (v) =>
    setExpand({
      ...expand,
      [v]: !expand[v],
    });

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
          root: `${classes.root} ${data.touched && Boolean(data.errors) && classes.error}`,
        }}
      >
        <ListItem disabled={!multi && data.disabled} button onClick={() => setShowItems(!showItems)}>
          <ListItemText primary={<Label require={data.require} label={primary} />} secondary={secondary} />
          <ListItemIcon>
            <IconButton onClick={() => setShowItems(!showItems)}>
              {showItems ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          </ListItemIcon>
        </ListItem>
        <List component="div" disablePadding classes={{ root: classes.list }}>
          {showItems
            ? trasformData(data)
                .data.filter((item) => !item.parent || expand[item.parent])
                .map((item) => {
                  const disabled =
                    selected.length &&
                    item.select.filter((i) => selected.includes(i)).length < selected.length &&
                    item.select.filter((i) => selected.includes(i)).length < item.select.length;
                  return (
                    <ListItem
                      key={item.id}
                      component="div"
                      style={{
                        padding: 0,
                        paddingLeft: 20 + item.select.length * 20,
                        userSelect: 'none',
                        color: !multi && disabled ? 'rgba(0,0,0,0.1)' : 'rgba(0,0,0,1)',
                        pointerEvents: !multi && disabled ? 'none' : 'auto',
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
                          onChange={() => handleChange(item.select, item.parent)}
                          {...checkboxProps}
                        />
                      </ListItemIcon>
                      <ListItemText primary={item.label} />
                      {item.children && (
                        <IconButton onClick={() => handleExpand(item.id)}>
                          {!expand[item.id] ? <ExpandMore /> : <ExpandLess />}
                        </IconButton>
                      )}
                    </ListItem>
                  );
                })
            : null}
        </List>
      </List>
      <div>{data.hint && <Hint title={data.hint} select />}</div>
    </div>
  );
};

export default TreeViewer;
