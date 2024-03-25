import { Grid, IconButton, List, ListItem, ListItemIcon, ListItemText } from '@material-ui/core';
import { ExpandLess, ExpandMore } from '@material-ui/icons';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import useSWR from 'swr';

import configTypes from './config';
import ModelList from './List';
import query from './query';
import SelectedModels from './Selected';
import useStyles from './styles';

import Hint from '../Hint';

import Label from '../RequireLabel';

const ModelAssignmentInput = ({
  onChange,
  value = [],
  disabled,
  helperText,
  label,
  touched,
  errors,
  hint,
  context,
  require,
}) => {
  const [showItem, setShowItem] = useState(false);
  const [selected, setSelected] = useState({});
  const [aliases, setAliases] = useState([]);

  const classes = useStyles();

  useEffect(() => {
    setSelected(value.reduce((acc, [id, alias]) => ({ ...acc, [id]: alias }), {}));
  }, [value]);

  useEffect(() => {
    setAliases(Object.entries(selected).map(([, alias]) => alias));
  }, [selected]);

  const handleChange = useCallback((id, alias) => {
    setSelected((pevSelected) => {
      const newState = { ...pevSelected, [id]: pevSelected[id] ? null : alias };

      Object.keys(newState).forEach((key) => {
        if (newState[key] === null) delete newState[key];
      });

      onChange({
        target: {
          value: Object.entries(newState),
        },
      });

      return newState;
    });
  }, []);

  const vars = useMemo(
    () => ({
      types: context?.length ? context : configTypes,
    }),
    [],
  );

  const { data } = useSWR([query, vars]);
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
        <ListItem button component="div" onClick={() => setShowItem(!showItem)}>
          <ListItemText primary={<Label label={primary} require={require} />} secondary={secondary} />
          <ListItemIcon>
            <IconButton onClick={() => setShowItem(!showItem)}>{showItem ? <ExpandLess /> : <ExpandMore />}</IconButton>
          </ListItemIcon>
        </ListItem>
        {showItem && (
          <Grid container spacing={2}>
            {!disabled && (
              <Grid item lg={3} md={4} sm={6} xs={6} className={classes.list}>
                <ModelList data={data.cards} handleChange={handleChange} />
              </Grid>
            )}
            <Grid
              item
              lg={disabled ? 12 : 9}
              sm={disabled ? 12 : 8}
              xs={disabled ? 12 : 6}
              className={classes.selectedModels}
            >
              <SelectedModels disabled={disabled} data={data.cards} selected={selected} handleChange={handleChange} />
            </Grid>
          </Grid>
        )}
      </List>
      {hint && <Hint title={hint} select />}
    </div>
  );
};

export default ModelAssignmentInput;
