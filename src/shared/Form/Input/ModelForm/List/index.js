import { List, ListItem, ListItemIcon, ListItemText, Checkbox } from '@material-ui/core';
import React from 'react';

import useStyles from './styles';

import Search from '../../../../View/Search';

const ModelList = ({ data, selected, setSelected }) => {
  const [searchFilter, setSearchFilter] = React.useState('');

  const classes = useStyles();

  const onSelectHandler = (id) => {
    const newState = { ...selected, [id]: !selected[id] };
    setSelected(newState);
  };
  return (
    <div className={classes.root}>
      <div className={classes.search}>
        <Search handleSearch={setSearchFilter} />
      </div>
      <List className={classes.list} disablePadding>
        {data
          .filter(
            (model) =>
              model.MODEL_NAME.toLowerCase().indexOf(searchFilter.toLowerCase()) > -1 ||
              model.MODEL_ALIAS.toLowerCase().indexOf(searchFilter.toLowerCase()) > -1,
          )
          .map((model) => {
            const { MODEL_ALIAS, MODEL_NAME, MODEL_ID } = model;
            return (
              <ListItem
                key={MODEL_ALIAS}
                id={MODEL_ALIAS}
                button
                style={{
                  background: selected[MODEL_ID] ? 'rgba(10, 40, 150, 0.1)' : '#fff',
                }}
                onMouseDown={() => onSelectHandler(MODEL_ID)}
                divider
              >
                <ListItemIcon>
                  <Checkbox id={MODEL_ALIAS} checked={!!selected[MODEL_ID]} />
                </ListItemIcon>
                <ListItemText primary={MODEL_NAME} secondary={MODEL_ALIAS} />
              </ListItem>
            );
          })}
      </List>
    </div>
  );
};

export default ModelList;
