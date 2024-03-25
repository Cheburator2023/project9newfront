import { LinearProgress, makeStyles, Paper, Typography } from '@material-ui/core';
import React from 'react';

import Modal from '../Modal';

const useStyles = makeStyles((theme) => ({
  root: {
    minWidth: 300,
    padding: theme.spacing(2, 4, 4, 3),
  },
}));

const Loader = ({ open, handleClose, message }) => {
  const classes = useStyles();

  return (
    <Modal open={open} handleClose={handleClose}>
      <Paper>
        <div className={classes.root}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
            <Typography>{message}</Typography>
          </div>
          <LinearProgress />
        </div>
      </Paper>
    </Modal>
  );
};

export default Loader;
