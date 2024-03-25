import { Box, Button, IconButton, Paper, Tooltip, Typography } from '@material-ui/core';
import { Close } from '@material-ui/icons';
import React from 'react';

import useStyles from './styles';

export function Confirmation({ onChange, confirmMessage, warningMessage = '' }) {
  const classes = useStyles();

  return (
    <Paper disableExpand>
      <div className={classes.root}>
        <div className={classes.action}>
          <div className={classes.form}>
            <Box fontWeight="fontWeightBold" fontSize="body1.fontSize">
              Подтвердите действие
            </Box>
          </div>
          <div className={classes.grow} />
          <Tooltip title="Закрыть окно">
            <IconButton onClick={() => onChange(false)}>
              <Close />
            </IconButton>
          </Tooltip>
        </div>
        <div className={classes.form}>
          <Typography>{confirmMessage}</Typography>
          {warningMessage && <Typography className={classes.warningMessage}>{warningMessage}</Typography>}
          <div className={classes.btnGroup}>
            <Button className={classes.btn} variant="contained" color="secondary" onClick={() => onChange(true)}>
              Да
            </Button>
            <Button className={classes.btn} variant="contained" color="primary" onClick={() => onChange(false)}>
              Нет
            </Button>
          </div>
        </div>
      </div>
    </Paper>
  );
}
