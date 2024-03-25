import { List } from '@material-ui/core';
import React from 'react';

import ListItem from './ListItem';
import useStyles from './styles';

import Search from '../../../../View/Search';

const ModelList = React.memo(({ data, handleChange }) => {
  const [searchFilter, setSearchFilter] = React.useState('');

  const classes = useStyles();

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
            if (model.MODEL_DESC === 'AutoML') {
              return null;
            }
            return <ListItem key={model.MODEL_ALIAS} model={model} handleChangeCallback={handleChange} />;
          })}
      </List>
    </div>
  );
});

export default ModelList;
