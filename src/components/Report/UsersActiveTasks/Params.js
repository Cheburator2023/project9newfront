import { makeStyles, TextField } from '@material-ui/core';
import React from 'react';

const useStyles = makeStyles((theme) => ({
  root: {
    width: 700,
  },
  container: {
    display: 'flex',
    marginBottom: '20px',
  },
}));

const Params = ({ params, onChange }) => {
  const classes = useStyles();

  const textFieldConfig = (name, label) => ({
    variant: 'outlined',
    label,
    id: name,
    value: params[name],
    style: { width: '100%', marginBottom: 20 },
    onChange: (e) =>
      onChange({
        ...params,
        [name]: e.target.value,
      }),
  });

  return (
    <div className={classes.root}>
      <TextField {...textFieldConfig('days_of_delay', 'Количество дней простоя')} />
    </div>
  );
};

export default Params;

