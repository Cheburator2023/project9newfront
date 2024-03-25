import { Modal, Backdrop } from '@material-ui/core';
import React from 'react';

import useStyles from './styles';

const ModalContainer = ({ open, handleClose, children, disableEscape }) => {
  const classes = useStyles();
  return (
    <Modal
      aria-labelledby="transition-modal-title"
      aria-describedby="transition-modal-description"
      className={classes.modal}
      open={Boolean(open)}
      onClose={(event, reason) => {
        if (disableEscape && reason === 'backdropClick') return false;
        handleClose(event, reason);
      }}
      closeAfterTransition
      BackdropComponent={Backdrop}
      BackdropProps={{
        timeout: 500,
      }}
      disableEscapeKeyDown={disableEscape}
    >
      <div style={{ outline: 'none' }}>{Boolean(open) && children}</div>
    </Modal>
  );
};

export default ModalContainer;
