import { Grid } from '@material-ui/core';
import React, { useMemo } from 'react';

import CardModel from './CardModel';

const SelectedModels = ({ selected, data, disabled, handleChange }) => {
  const onCloseHandler = (id) => handleChange(id, null);

  const selectedData = useMemo(() => data.filter((item) => selected[item.MODEL_ID]), [data, selected]);

  return (
    <Grid container spacing={2}>
      {selectedData.map((model) => (
        <Grid key={model.MODEL_ID} item sm={12} md={6} lg={4} xl={4}>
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
