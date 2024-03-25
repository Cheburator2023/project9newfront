import { useQuery } from '@apollo/client';
import { Grid } from '@material-ui/core';
import React, { useState, useMemo } from 'react';

import { AddedModeOff } from './AddedModeOff';
import { AddedModeOn } from './AddedModeOn';
import { GET_CARDS } from './queries';

import useStyles from './styles';

export function EditModel({ models, deleteModel, addModels, editable }) {
  const classes = useStyles();
  const [addMode, setAddMode] = useState(false);
  const { data } = useQuery(GET_CARDS);

  const modelsFilter = useMemo(
    () => data?.cards.filter((c) => !models.filter((m) => m.MODEL_ALIAS === c.MODEL_ALIAS).length),
    [data],
  );

  if (!data)
    return (
      <Grid item sm={6}>
        Loading ...
      </Grid>
    );

  return (
    <div data-test-id="scaleModelsWrapper" className={classes.editModels}>
      {addMode ? (
        <AddedModeOn data={modelsFilter} setAddMode={setAddMode} addModels={addModels} />
      ) : (
        <AddedModeOff data={models} editable={editable} setAddMode={setAddMode} deleteModel={deleteModel} />
      )}
    </div>
  );
}
