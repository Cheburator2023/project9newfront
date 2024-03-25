import { useMutation, useQuery } from '@apollo/client';
import React, { useCallback, useState } from 'react';

import { CANCEL_MODEL } from './mutations';
import { GET_BPMN_INSTANCES_BY_KEY } from './queries';

import { Confirmation, Instance } from './shared';

const cancelInstanceKey = 'cancel';

const Archive = ({ MODEL_ID, handleClose }) => {
  const [instance, setInstance] = useState();

  const { loading, refetch: refetchBpmnInstances } = useQuery(GET_BPMN_INSTANCES_BY_KEY, {
    variables: { modelId: MODEL_ID, key: cancelInstanceKey },
    onCompleted: ({ bpmnInstancesByKey }) => {
      if (bpmnInstancesByKey.length) {
        setInstance(bpmnInstancesByKey[0].BPMN_INSTANCE_ID);
      }
    },
  });

  const [cancelModel] = useMutation(CANCEL_MODEL, {
    onCompleted: () => refetchBpmnInstances(),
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
    return <div>Loading ...</div>;
  }

  if (instance) {
    return <Instance onClose={handleClose} header="Отмена разработки модели" inst={instance} />;
  }

  return <Confirmation onChange={handleOnChange} confirmMessage="Вы хотите остановить модель?" />;
};

export default Archive;
