import { Typography, Button } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import React from 'react';

const useStyles = makeStyles((theme) => ({
  root: {
    flexWrap: 'wrap',
    display: 'flex',
    alignItems: 'center',
    marginBottom: theme.spacing(2),
  },
  btn: {
    padding: theme.spacing(1, 2),
    margin: theme.spacing(0, 2),
  },
}));

const TableGroups = ({ groupsLabel = 'Фильтры:', groups = [], values = [], setValue = () => {} }) => {
  const classes = useStyles();
  return (
    <div className={classes.root}>
      <Typography component="div" variant="body1" color="textSecondary">
        {groupsLabel}
      </Typography>
      {groups.map((group) => (
        <Button
          key={group}
          className={classes.btn}
          variant={values.includes(group) ? 'contained' : 'text'}
          color={values.includes(group) ? 'primary' : 'default'}
          onClick={() => setValue(group)}
        >
          {group}
        </Button>
      ))}
    </div>
  );
};

export { TableGroups };
