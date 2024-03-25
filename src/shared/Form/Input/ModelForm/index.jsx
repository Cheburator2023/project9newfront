import { Grid } from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import useSWR from 'swr';

import ModelList from './List';
import query from './query';
import SelectedModels from './Selected';
import useStyles from './styles';

const ModelsForm = ({ onChange, value, disabled = false }) => {
  const [selected, setSelected] = useState(value.reduce((prev, curr) => ({ ...prev, [curr]: true }), {}));
  useEffect(() => {
    onChange({
      target: {
        value: Object.keys(selected).filter((i) => selected[i]),
      },
    });
  }, [selected]);
  const classes = useStyles();

  const { data } = useSWR([query]);
  if (!data) return <div>Loading...</div>;

  return (
    <Grid container spacing={2} className={classes.root}>
      {!disabled && (
        <Grid item lg={3} md={4} sm={6} xs={6} className={classes.list}>
          <ModelList data={data.cards} selected={selected} setSelected={setSelected} onChange={onChange} />
        </Grid>
      )}
      <Grid
        item
        lg={disabled ? 12 : 9}
        sm={disabled ? 12 : 8}
        xs={disabled ? 12 : 6}
        className={classes.selectedModels}
      >
        <SelectedModels
          disabled={disabled}
          data={data.cards}
          selected={selected}
          setSelected={setSelected}
          onChange={onChange}
        />
      </Grid>
    </Grid>
  );
};

export default ModelsForm;
