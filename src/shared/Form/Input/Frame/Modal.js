import { makeStyles } from '@material-ui/core/styles';
import React, { useState } from 'react';

import Input from '..';
import Modal from '../../../Modal';

const style = makeStyles((theme) => ({
  root: {
    background: theme.palette.background.default,
    padding: theme.spacing(3, 3, 0, 3),
    minWidth: 400,
  },
}));

const FrameModal = (props) => {
  const classes = style();
  const { open, handleClose, id, data, form } = props;
  console.log(id, data);
  const [frameValue] = useState(
    form.reduce(
      (p, f) => ({
        ...p,
        [`artefact-${f.ARTEFACT_ID}`]: '',
      }),
      {},
    ),
  );
  return (
    <Modal open={open} handleClose={handleClose}>
      <div className={classes.root}>
        {form.map((f, index) => (
          <Input
            key={`frame.f.${index}`}
            inputProps={{
              id: `artefact-${f.ARTEFACT_ID}`,
              type: f.ARTEFACT_TYPE_DESC,
              label: f.ARTEFACT_LABEL,
              helperText: f.ARTEFACT_DESC,
              value: frameValue[`artefact-${f.ARTEFACT_ID}`],
            }}
          />
        ))}
      </div>
    </Modal>
  );
};

export default FrameModal;
