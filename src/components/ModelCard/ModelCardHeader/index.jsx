import { Select, FormControl, MenuItem, FormHelperText, IconButton, Tooltip } from '@material-ui/core';
import { FastRewind, Stop, Delete } from '@material-ui/icons';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import useStyles from './styles';

import { SUM_MF_PREFIX } from '../../AppLayout/Layout/constants';
import { MODEL_ACTION_TYPES } from '../constants';

export const ModelCardHeader = ({
  setModelAction,
  data,
  id,
  version,
  card,
  enableRollback = true,
  enableRemove,
  enableStop,
  modelActiveStatus,
}) => {
  const classes = useStyles();
  const [value, handleChange] = useState(version);

  return (
    <div className={classes.root}>
      <FormControl variant="filled" className={classes.form}>
        <Select
          labelId="demo-simple-select-outlined-label"
          id="demo-simple-select-outlined"
          variant="outlined"
          value={value}
          onChange={(event) => {
            handleChange(event.target.value);
          }}
          inputProps={{
            className: classes.Select,
          }}
          classes={{
            root: classes.Select,
          }}
          label="Age"
        >
          {data.map((item) => (
            <MenuItem
              value={item}
              key={`model.id.${id}.version..${item}`}
              component={Link}
              to={card ? `${SUM_MF_PREFIX}/registry/${card}/${id}/${item}` : `${SUM_MF_PREFIX}/model/${id}/${item}`}
            >
              {item}
            </MenuItem>
          ))}
        </Select>
        <FormHelperText>Версия модели</FormHelperText>
      </FormControl>
      <div className={classes.grow} />
      <div>
        {enableRollback && (
          <Tooltip title="Откатить модель к определенному шагу">
            <IconButton onClick={() => setModelAction(MODEL_ACTION_TYPES.rollback)}>
              <FastRewind />
            </IconButton>
          </Tooltip>
        )}
        {modelActiveStatus ? (
          <>
            {enableStop && (
              <Tooltip title="Остановить модель">
                <IconButton onClick={() => setModelAction(MODEL_ACTION_TYPES.stop)}>
                  <Stop />
                </IconButton>
              </Tooltip>
            )}
            {enableRemove && (
              <Tooltip title="Вывести модель из эксплуатации">
                <IconButton onClick={() => setModelAction(MODEL_ACTION_TYPES.remove)}>
                  <Delete />
                </IconButton>
              </Tooltip>
            )}
          </>
        ) : null}
      </div>
    </div>
  );
};

