import { useQuery, useMutation } from '@apollo/client';
import React, { useState } from 'react';

import { fieldMapping, artefactMapping } from './helpers/formMapping';

import { UPDATE_ARTEFACTS_HISTORY } from './mutations';
import { GET_POSSIBLE_VALUES } from './queries';

import ModalForm from '../../../../shared/Form/ModalForm';

const ArtefactEdit = ({ open, handleClose, artefact, model, mutate }) => {
  const [uploading, setUploading] = useState(false);
  const [updateArtefactsHistory] = useMutation(UPDATE_ARTEFACTS_HISTORY);
  const { data } = useQuery(GET_POSSIBLE_VALUES, { variables: { id: artefact?.ARTEFACT_ID } });

  const handleSubmit = async (_, action, fields) => {
    try {
      setUploading(true);
      action.setStatus('loading');

      await updateArtefactsHistory({
        variables: {
          model,
          artefact: artefactMapping(artefact, fields),
        },
        onCompleted: () => {
          action.setStatus('complete');
          mutate();
        },
        onError: () => {
          action.setStatus('error');
        },
      });
    } catch (e) {
      action.setStatus('error');
    } finally {
      setUploading(false);
    }
  };

  if (!open || !artefact || !data) {
    return null;
  }

  const toProps = {
    ...fieldMapping(artefact, data.possibleValues),
    handleSubmit,
    handleClose,
    open,
    headMessage: 'Редактирование выбранного артефакта',
    disable: uploading,
  };

  return <ModalForm {...toProps} />;
};

export default ArtefactEdit;
