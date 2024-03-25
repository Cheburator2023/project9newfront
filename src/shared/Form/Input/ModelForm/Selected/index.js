import { Grid } from '@material-ui/core';
import React from 'react';

import CardModel from './CardModel';

const SelectedModels = ({ data, selected, setSelected, disabled }) => {
  const onCloseHandler = (id) => setSelected((prev) => ({ ...prev, [id]: false }));
  return (
    <Grid container spacing={2}>
      {data
        .filter((d) => selected[d.MODEL_ID])
        .map((model) => (
          <Grid key={model.MODEL_ID} item sm={12} md={6} lg={4} xl={3}>
            <CardModel disabled={disabled} model={model} onCloseHandler={onCloseHandler} />
          </Grid>
        ))}
      {disabled && !Object.keys(selected).length && (
        <Grid item xs={12}>
          Ничего не выбрано
        </Grid>
      )}
    </Grid>
  );
};

export default SelectedModels;
