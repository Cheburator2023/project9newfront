import { Paper, Typography, Divider, Collapse, IconButton } from '@material-ui/core';
import { ExpandLess, ExpandMore, Close } from '@material-ui/icons';
import React, { useState } from 'react';

import useStyles from './styles';

const Card = ({
  children,
  header,
  margin = null,
  defaultExpand = true,
  disableExpand = false,
  disableClose = true,
  onClose,
}) => {
  const classes = useStyles();
  const [expand, setExpand] = useState(defaultExpand);

  return (
    <Paper className={`${classes.root} ${margin && classes.rootMargin}`}>
      <div className={classes.title}>
        <Typography variant="body1" component="div" color="textSecondary">
          {header}
        </Typography>
        <div>
          {!disableExpand && (
            <IconButton onClick={() => setExpand(!expand)}>{expand ? <ExpandLess /> : <ExpandMore />}</IconButton>
          )}
          {!disableClose && (
            <IconButton onClick={onClose}>
              <Close />
            </IconButton>
          )}
        </div>
      </div>
      <Divider />
      <Collapse in={expand || disableExpand}>
        <div>{children}</div>
      </Collapse>
    </Paper>
  );
};

export default Card;
