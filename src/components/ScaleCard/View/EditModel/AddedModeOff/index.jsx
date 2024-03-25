import { List, Button, ListItem, ListItemIcon, ListItemText, Typography } from '@material-ui/core';
import { Add, Close } from '@material-ui/icons';
import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

import useStyles from './styles';

export function AddedModeOff({ data, editable, setAddMode, deleteModel }) {
  const navigate = useNavigate();
  const classes = useStyles();

  const linkTo = useCallback((id, version) => navigate(`/model/${id}/${version}`), [navigate]);

  return (
    <>
      {editable && (
        <Button data-test-id="scaleAddModel" className={classes.button} onMouseDown={() => setAddMode(true)}>
          <div className={classes.buttonLabel}>
            <Add />
            <Typography>ДОБАВИТЬ МОДЕЛЬ</Typography>
          </div>
        </Button>
      )}
      <List data-test-id="scaleModelsList" className={classes.list} disablePadding>
        {data.map((model) => {
          const { MODEL_ALIAS, MODEL_NAME, MODEL_ID } = model;

          return (
            <ListItem
              data-test-id="scaleModelsItem"
              onMouseDown={() => linkTo(model.ROOT_MODEL_ID, model.MODEL_VERSION)}
              button
              key={MODEL_ALIAS}
              id={MODEL_ALIAS}
              divider
            >
              <ListItemText primary={<Typography variant="body1">{MODEL_NAME}</Typography>} secondary={MODEL_ALIAS} />
              {editable && (
                <ListItemIcon>
                  <Close
                    className={classes.icon}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      deleteModel(MODEL_ID);
                    }}
                  />
                </ListItemIcon>
              )}
            </ListItem>
          );
        })}
      </List>
    </>
  );
}
