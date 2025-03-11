import { useMutation, useQuery } from '@apollo/client';
import { CircularProgress } from '@material-ui/core';
import React, { useCallback, useState } from 'react';

import { CANCEL_MODEL } from './mutations';
import { GET_BPMN_INSTANCES_BY_KEY } from './queries';

import { Confirmation, Instance } from './shared';

const cancelInstanceKey = 'cancel';

export const Archive = ({ MODEL_ID, handleClose, onSuccess }) => {
  const [instance, setInstance] = useState();
  const [showError, setShowError] = useState();

  const { loading, refetch: refetchBpmnInstances } = useQuery(GET_BPMN_INSTANCES_BY_KEY, {
    variables: { modelId: MODEL_ID, key: cancelInstanceKey },
    onCompleted: ({ bpmnInstancesByKey }) => {
      if (bpmnInstancesByKey.length) {
        setInstance(bpmnInstancesByKey[0].BPMN_INSTANCE_ID);
      }
    },
  });

  const [cancelModel, { loading: cancelInProgress }] = useMutation(CANCEL_MODEL, {
    onCompleted: async () => {
      setShowError(false);
      await refetchBpmnInstances();
      await onSuccess();
      handleClose();
    },
    onError: () => {
      setShowError(true);
    },
  });

  const handleOnChange = useCallback(
    (cancelConfirmed) => {
      if (cancelConfirmed) {
        cancelModel({ variables: { id: MODEL_ID } });
      } else {
        handleClose();
      }
    },
    [MODEL_ID, handleClose],
  );

  if (loading) {
    return (
      <div>
        <CircularProgress />
      </div>
    );
  }

  if (instance) {
    return <Instance onClose={handleClose} header="Отмена разработки модели" inst={instance} />;
  }

  return (
    <Confirmation
      onChange={handleOnChange}
      loading={cancelInProgress}
      confirmMessage="Вы хотите остановить модель?"
      error={showError}
      setError={setShowError}
    />
  );
};

