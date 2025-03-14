import { Button, IconButton, LinearProgress, Chip, Paper, Tooltip, Typography } from '@material-ui/core';
import { Close } from '@material-ui/icons';
import React from 'react';

import useStyles from './styles';

export function Confirmation({
  onChange,
  confirmMessage,
  setError = () => {},
  error = false,
  loading = false,
  warningMessage = '',
}) {
  const classes = useStyles();

  return (
    <Paper disableExpand>
      {loading && <LinearProgress />}

      <div className={classes.root}>
        <div className={classes.action}>
          <div className={classes.form}>
            <Typography variant="h5">Подтвердите действие</Typography>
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

          {error && (
            <div>
              <Chip
                variant="outlined"
                color="secondary"
                label="Ошибка запроса. Попробуйте выполнить действие еще раз"
                onDelete={() => setError(false)}
              />
            </div>
          )}

          <div className={classes.btnGroup}>
            <Button
              className={classes.btn}
              variant="contained"
              color="secondary"
              onClick={() => onChange(true)}
              disabled={loading}
            >
              Да
            </Button>
            <Button
              className={classes.btn}
              variant="contained"
              color="primary"
              onClick={() => onChange(false)}
              disabled={loading}
            >
              Нет
            </Button>
          </div>
        </div>
      </div>
    </Paper>
  );
}

