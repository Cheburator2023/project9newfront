import React, { useCallback, useMemo } from 'react';

import { Archive } from './Archive';
import { Remove } from './Remove';
import Rollback from './Rollback';

import Modal from '../../../shared/Modal';
import { MODEL_ACTION_TYPES } from '../constants';

export const ModelModal = ({ modelAction, setModelAction, data, onSuccess }) => {
  const handleClose = useCallback(() => {
    setModelAction(null);
  }, [setModelAction]);

  const content = useMemo(() => {
    if (modelAction === MODEL_ACTION_TYPES.rollback) {
      return <Rollback instance={{ BPMN_INSTANCE_ID: data.card.MODEL_ID }} handleClose={handleClose} />;
    }
    if (modelAction === MODEL_ACTION_TYPES.stop) {
      return <Archive handleClose={handleClose} onSuccess={onSuccess} {...data.card} />;
    }
    if (modelAction === MODEL_ACTION_TYPES.remove) {
      return <Remove handleClose={handleClose} onSuccess={onSuccess} {...data.card} />;
    }
  }, [data.card, handleClose, modelAction]);

  return (
    <Modal open={Boolean(modelAction)} handleClose={handleClose}>
      {content}
    </Modal>
  );
};

