import { Box } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import React from 'react';

const useStyles = makeStyles((theme) => ({
  root: {},
  title: {
    marginBottom: theme.spacing(1),
  },
}));

export function ContentBlock({ label, children, titleDisable = false }) {
  const classes = useStyles();
  return (
    <div className={classes.root}>
      {!titleDisable && (
        <Box fontWeight="fontWeightBold" fontSize="body1.fontSize" className={classes.title}>
          {label}
        </Box>
      )}
      {children}
    </div>
  );
}
