import { List, ListItem, ListItemText, ListItemIcon, IconButton, Checkbox } from '@material-ui/core';
import { ExpandMore, ExpandLess } from '@material-ui/icons';
import React from 'react';

import useStyles from './styles';
import { trasformData } from './transform';

import Search from '../../../View/Search';
import Hint from '../Hint';
import Label from '../RequireLabel';

const TreeViewer = (data) => {
  const classes = useStyles();
  const [selected, setSelected] = React.useState([]);
  const [expand, setExpand] = React.useState([]);
  const [showItems, setShowItems] = React.useState(false);
  const [multiSelected, setMultiSelected] = React.useState([]);
  const [searchFilter, setSearchFilter] = React.useState(null);
  const [transformedData, setTransformedData] = React.useState(null);

  React.useEffect(() => {
    setSelected(data.value);
    if (!data.value?.length) {
      setMultiSelected([]);
    }
  }, [data.value]);

  React.useEffect(() => {
    setTransformedData(trasformData(data));
  }, [data]);

  React.useEffect(() => {
    if (!showItems) {
      setSearchFilter('');
    }
  }, [showItems]);

  const handleChange = (select) => {
    let newMultiSelected = [];
    const item = select[0];

    const checkExist = multiSelected.filter((m) => m.item === item).length > 0;
    if (checkExist) newMultiSelected = multiSelected.filter((m) => m.item !== item && !m.parent.includes(item));
    else newMultiSelected = multiSelected.concat(select.map((s, i, a) => ({ item: s, parent: a.slice(i + 1) })));

    setMultiSelected(newMultiSelected);

    const selectedValues = newMultiSelected
      .reduce((p, i) => p.concat([i.item, ...i.parent]), [])
      .filter((v, i, a) => a.indexOf(v) === i);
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

  const dataFilter = (newData) => {
    if (newData.label.toUpperCase().includes(searchFilter?.toUpperCase()) || !searchFilter) return true;

    return transformedData.newData
      .filter((d) => d.parent === newData.id)
      .map(dataFilter)
      .flat(Infinity)
      .some((d) => d);
  };

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <List
        component="div"
        disablePadding
        classes={{
          root: `${classes.root} ${data.touched && Boolean(data.errors) && classes.error}`,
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
        {data.searchFilter && showItems && <Search handleSearch={setSearchFilter} />}
        <List component="div" disablePadding classes={{ root: classes.list }}>
          {showItems &&
            transformedData.data
              .filter(dataFilter)
              .filter((item) => !item.parent || expand.filter((e) => e.id === item.parent).length > 0)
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
                      onChange={() => handleChange(item.select, item.parent)}
                    />
                  </ListItemIcon>
                  <ListItemText primary={item.label} />
                  {item.children && (
                    <IconButton onClick={() => handleExpand(item)}>
                      {!expand[item.id] ? <ExpandMore /> : <ExpandLess />}
                    </IconButton>
                  )}
                </ListItem>
              ))}
        </List>
      </List>
      {data.hint && <Hint title={data.hint} select />}
    </div>
  );
};

export default TreeViewer;
