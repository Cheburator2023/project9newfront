import { useMutation, useQuery } from '@apollo/client';
import React, { useCallback, useState, useMemo } from 'react';

import { REMOVE_MODEL } from './mutations';
import { GET_BPMN_INSTANCES_BY_KEY } from './queries';

import { Confirmation, Instance } from './shared';

const removeInstanceKey = 'removal';

export const Remove = ({ MODEL_ID, MODEL_VERSION, VERSIONS, handleClose, onSuccess }) => {
  const [instance, setInstance] = useState();
  const [showError, setShowError] = useState();

  const { loading, refetch: refetchBpmnInstances } = useQuery(GET_BPMN_INSTANCES_BY_KEY, {
    variables: { modelId: MODEL_ID, key: removeInstanceKey },
    onCompleted: ({ bpmnInstancesByKey }) => {
      if (bpmnInstancesByKey.length) {
        setInstance(bpmnInstancesByKey[0].BPMN_INSTANCE_ID);
      }
    },
  });

  const [removeModel, { loading: removeInProgress }] = useMutation(REMOVE_MODEL, {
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
    (removeConfirmed) => {
      if (removeConfirmed) {
        removeModel({ variables: { id: MODEL_ID } });
      } else {
        handleClose();
      }
    },
    [MODEL_ID, handleClose],
  );

  const isActualModel = useMemo(() => VERSIONS.length === MODEL_VERSION, [MODEL_VERSION, VERSIONS]);

  if (loading) {
    return <div>Загрузка ...</div>;
  }

  if (instance) {
    return <Instance onClose={handleClose} inst={instance} header="Вывод модели из эксплуатации" />;
  }

  return (
    <Confirmation
      onChange={handleOnChange}
      warningMessage={isActualModel ? 'Вывод актуальной версии модели' : null}
      confirmMessage="Вы хотите вывести модель из эксплуатации?"
      loading={removeInProgress}
      error={showError}
      setError={setShowError}
    />
  );
};

