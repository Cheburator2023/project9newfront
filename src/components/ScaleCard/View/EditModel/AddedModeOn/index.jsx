import { Button, Checkbox, List, ListItem, ListItemIcon, ListItemText, Typography } from '@material-ui/core';
import { Add, Close } from '@material-ui/icons';
import React, { useState } from 'react';

import useStyles from './styles';

import Search from '../../../../../shared/View/Search';

export function AddedModeOn({ data, setAddMode, addModels }) {
  const [searchFilter, setSearchFilter] = useState('');
  const [selected, setSelected] = useState({});
  const classes = useStyles();

  const onSelectHandler = (id) => {
    const newState = {
      ...selected,
      [id]: !selected[id],
    };
    setSelected(newState);
  };

  return (
    <>
      <div className={classes.search}>
        <Search handleSearch={setSearchFilter} />
      </div>
      <Button
        data-test-id="scaleConfirmAdd"
        className={classes.button}
        onMouseDown={() => {
          const riskScaleModels = Object.keys(selected).filter((key) => selected[key]);

          if (riskScaleModels.length) {
            addModels(riskScaleModels);
          }

          setAddMode(false);
        }}
      >
        <div className={classes.buttonLabel}>
          {Object.keys(selected).filter((key) => selected[key]).length ? (
            <>
              <Add />
              <Typography>ДОБАВИТЬ</Typography>
            </>
          ) : (
            <>
              <Close />
              <Typography>ОТМЕНИТЬ</Typography>
            </>
          )}
        </div>
      </Button>
      <List data-test-id="scaleModelsEditList" className={classes.list} disablePadding>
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
                data-test-id="scaleModelsEditItem"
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
    </>
  );
}
