import { Checkbox, IconButton, List, ListItem, ListItemIcon, ListItemText } from '@material-ui/core';
import { ExpandLess, ExpandMore } from '@material-ui/icons';
import { useEffect, useMemo, useRef, useState } from 'react';
import useSWR from 'swr';

import allTypes from './config';
import query from './query';
import useStyles from './styles';

import Search from '../../../View/Search';
import Hint from '../Hint';

const ModelInput = ({ onChange, value, context = [], disabled, helperText, label, touched, errors, multi, hint }) => {
  const [showItems, setShowItems] = useState(false);
  const [selected, setSelected] = useState({});
  const [searchFilter, setSearchFilter] = useState('');
  const [aliases, setAliases] = useState([]);

  const classes = useStyles();

  useEffect(() => {
    if (!showItems) {
      setSearchFilter('');
    }
  }, [showItems]);

  const vars = useMemo(
    () => ({
      types: context?.length ? context : allTypes,
    }),
    [],
  );

  const { data } = useSWR([query, vars]);

  const valueRef = useRef(value);

  if (JSON.stringify(value) !== JSON.stringify(valueRef.current)) valueRef.current = value;

  const handleChange = (newState) =>
    onChange({
      target: {
        value: Object.keys(newState).length ? newState : '',
      },
    });

  useEffect(() => {
    if (data?.cards) {
      const prevModels = Object.keys(valueRef.current);

      const newState = data.cards
        .filter(({ MODEL_ALIAS }) => prevModels.includes(MODEL_ALIAS))
        .reduce((acc, model) => ({ ...acc, [model.MODEL_ALIAS]: model }), {});

      setSelected(newState);
      handleChange(newState);
    }
  }, [valueRef.current, data]);

  useEffect(() => {
    if (data?.cards) {
      setAliases(Object.keys(selected));
    }
  }, [selected, data]);

  const handleSelect = (alias, model) => {
    const newState = { ...selected, [alias]: selected[alias] ? null : model };

    Object.keys(newState).forEach((key) => {
      if (newState[key] === null) delete newState[key];
    });

    setSelected(newState);
    handleChange(newState);
  };

  if (!data) return <div>Loading...</div>;

  const primary = aliases.length ? aliases.join('::') : helperText;
  const secondary = aliases.length ? helperText : label;

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <List
        component="div"
        disablePadding
        classes={{
          root: `${classes.root} ${touched && Boolean(errors) && classes.error}`,
        }}
      >
        <ListItem button disabled={disabled} component="div" onClick={() => setShowItems(!showItems)}>
          <ListItemText primary={primary} secondary={secondary} />
          <ListItemIcon>
            <IconButton onClick={() => setShowItems(!showItems)}>
              {showItems ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          </ListItemIcon>
        </ListItem>
        {showItems && <Search handleSearch={setSearchFilter} />}
        <List className={classes.list}>
          {showItems &&
            data.cards
              .filter(
                ({ MODEL_NAME, MODEL_ALIAS }) =>
                  MODEL_NAME.toLowerCase().includes(searchFilter.toLowerCase()) ||
                  MODEL_ALIAS.toLowerCase().includes(searchFilter.toLowerCase()) ||
                  !searchFilter,
              )
              .map((model) => {
                const { MODEL_ALIAS, MODEL_NAME, MODEL_ID } = model;
                return (
                  <ListItem
                    disabled={!multi && !selected[MODEL_ALIAS] && aliases.length}
                    key={MODEL_ALIAS}
                    id={MODEL_ALIAS}
                    button
                    style={{
                      background: selected[MODEL_ID] ? 'rgba(10, 40, 150, 0.1)' : '#fff',
                    }}
                    onMouseDown={() => handleSelect(MODEL_ALIAS, model)}
                    divider
                  >
                    <ListItemIcon>
                      <Checkbox id={MODEL_ALIAS} checked={!!selected[MODEL_ALIAS]} />
                    </ListItemIcon>
                    <ListItemText primary={MODEL_NAME} secondary={MODEL_ALIAS} />
                  </ListItem>
                );
              })}
        </List>
      </List>
      {hint && <Hint title={hint} select />}
    </div>
  );
};

export default ModelInput;
