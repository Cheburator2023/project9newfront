import { makeStyles } from '@material-ui/core/styles';
import React from 'react';

const useStyles = makeStyles((theme) => ({
  root: {
    color: theme.palette.error.main,
    fill: theme.palette.error.main,
    fontSize: 12,
  },
}));

const InputLabel = ({ label, require }) => {
  const classes = useStyles();
  return (
    <div>
      {label}
      {require ? <sup className={classes.root}>*</sup> : null}
    </div>
  );
};

export default InputLabel;
