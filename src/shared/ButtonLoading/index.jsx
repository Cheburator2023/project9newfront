import Button from '@material-ui/core/Button';
import CircularProgress from '@material-ui/core/CircularProgress';
import { makeStyles } from '@material-ui/core/styles';
import React, { useCallback } from 'react';

const useStyles = makeStyles(() => ({
  root: {
    display: 'flex',
    alignItems: 'center',
  },
  wrapper: {
    position: 'relative',
  },
  buttonSuccess: {
    '&:hover': {
      backgroundColor: '#0a289629',
    },
  },
  buttonProgress: {
    color: '#0a2896',
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12,
  },
}));

export default function ButtonLoading({ loading, onClick, name, id }) {
  const classes = useStyles();

  const handleButtonClick = useCallback(() => {
    if (!loading) {
      onClick();
    }
  }, [loading, onClick]);

  return (
    <div id={id} className={classes.root}>
      <div className={classes.wrapper}>
        <Button
          variant="outlined"
          color="primary"
          className={!loading ? classes.buttonSuccess : ''}
          disabled={loading}
          onClick={handleButtonClick}
        >
          {name}
        </Button>
        {loading && <CircularProgress size={24} className={classes.buttonProgress} />}
      </div>
    </div>
  );
}
