import { useMutation } from '@apollo/client';
import React, { useState } from 'react';

import { fieldMapping } from './helpers/formMapping';

import { UPDATE_META_INFO } from './mutations';

import ModalForm from '../../../../shared/Form/ModalForm';

const MetaEdit = ({ open, handleClose, meta, model, mutate }) => {
  const [uploading, setUploading] = useState(false);
  const [updateMetaInfo] = useMutation(UPDATE_META_INFO);

  const handleSubmit = async (_, action, fields) => {
    try {
      setUploading(true);
      action.setStatus('loading');

      await updateMetaInfo({
        variables: {
          MODEL_ID: model,
          [fields[0].id]: fields[0].value,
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

  if (!open || !meta) {
    return null;
  }

  const toProps = {
    ...fieldMapping(meta),
    handleSubmit,
    handleClose,
    open,
    headMessage: 'Редактирование мета информации',
    disable: uploading,
  };

  return <ModalForm {...toProps} />;
};

export default MetaEdit;
