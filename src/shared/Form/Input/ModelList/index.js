import { Checkbox, IconButton, List, ListItem, ListItemIcon, ListItemText } from '@material-ui/core';
import { ExpandLess, ExpandMore } from '@material-ui/icons';
import { useEffect, useMemo, useState } from 'react';
import useSWR from 'swr';

import configTypes from './config';
import query from './query';
import useStyles from './styles';

import Search from '../../../View/Search';
import Hint from '../Hint';

const ModelReportInput = ({
  onChange,
  value,
  context = [],
  disabled,
  helperText,
  label,
  touched,
  errors,
  multi,
  hint,
}) => {
  const [showItems, setShowItems] = useState(false);
  const [selected, setSelected] = useState({});
  const [searchFilter, setSearchFilter] = useState('');
  const [aliases, setAliases] = useState([]);

  useEffect(() => {
    if (!showItems) {
      setSearchFilter('');
    }
  }, [showItems]);

  const classes = useStyles();

  const vars = useMemo(
    () => ({
      types: context?.length ? context : configTypes,
    }),
    [],
  );

  const { data } = useSWR([query, vars]);

  useEffect(() => {
    if (data?.cards) {
      setSelected(
        data.cards
          .filter(({ MODEL_ID }) => value.includes(MODEL_ID))
          .reduce((acc, { MODEL_ID, MODEL_ALIAS }) => ({ ...acc, [MODEL_ID]: MODEL_ALIAS }), {}),
      );
    }
  }, [value, data]);

  useEffect(() => {
    if (data?.cards) {
      setAliases(Object.entries(selected).map(([, alias]) => alias));
    }
  }, [selected, data]);

  const handleChange = (id, alias) => {
    const newState = { ...selected, [id]: selected[id] ? null : alias };

    Object.keys(newState).forEach((key) => {
      if (newState[key] === null) delete newState[key];
    });

    setSelected(newState);

    onChange({
      target: {
        value: Object.keys(newState),
      },
    });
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
              .map(({ MODEL_ALIAS, MODEL_NAME, MODEL_ID }) => (
                <ListItem
                  disabled={!multi && !selected[MODEL_ID] && aliases.length}
                  key={MODEL_ALIAS}
                  id={MODEL_ALIAS}
                  button
                  style={{
                    background: selected[MODEL_ID] ? 'rgba(10, 40, 150, 0.1)' : '#fff',
                  }}
                  onMouseDown={() => handleChange(MODEL_ID, MODEL_ALIAS)}
                  divider
                >
                  <ListItemIcon>
                    <Checkbox id={MODEL_ALIAS} checked={!!selected[MODEL_ID]} />
                  </ListItemIcon>
                  <ListItemText primary={MODEL_NAME} secondary={MODEL_ALIAS} />
                </ListItem>
              ))}
        </List>
      </List>
      {hint && <Hint title={hint} select />}
    </div>
  );
};

export default ModelReportInput;
