import { Button, IconButton } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { PowerOff } from '@material-ui/icons';
import React from 'react';

const useStyles = makeStyles((theme) => ({
  buttonWrapper: {
    width: '100%',
    padding: '8px 16px',
    boxSizing: 'border-box',
  },
  button: {
    width: '100%',
    background: theme.palette.primary.contrastText,
    color: theme.palette.primary.main,
  },
  IconButton: {
    color: theme.palette.primary.contrastText,
  },
}));

function LogoutButton({ mainMenuOpened, onClick }) {
  const classes = useStyles();

  return mainMenuOpened ? (
    <div className={classes.buttonWrapper}>
      <Button
        classes={{
          root: classes.button,
        }}
        onClick={onClick}
        variant="contained"
        startIcon={<PowerOff />}
      >
        Выйти
      </Button>
    </div>
  ) : (
    <IconButton onClick={onClick} aria-label="logout" component="label" classes={{ root: classes.IconButton }}>
      <PowerOff />
    </IconButton>
  );
}

export { LogoutButton };
