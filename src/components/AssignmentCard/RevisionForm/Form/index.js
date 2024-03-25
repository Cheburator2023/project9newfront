import React, { useState } from 'react';

import formMapping from './formMapping';

import query from './query';

import { withFetch } from '../../../../shared/FetchProvider';
import ModalForm from '../../../../shared/Form/ModalForm';
import inputArtefact from '../../helpers/inputArtefact';
import mapAssignmentArtefactToInput from '../../helpers/mapAssignmentArtefactToInput';

const Form = ({ data, assignment, models, open, handleClose, handleSuccessRevision, graphql }) => {
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (values, action, fields) => {
    try {
      setUploading(true);
      action.setStatus('loading');

      const artefacts = inputArtefact(fields, values);

      artefacts.push(
        // eslint-disable-next-line no-prototype-builtins
        ...assignment.ARTEFACTS.filter((a) => !values.hasOwnProperty(`artefact-${a.ARTEFACT_ID}`)).reduce(
          (acc, a) => [...acc, ...mapAssignmentArtefactToInput(a)],
          [],
        ),
      );

      const modelsIds = models.map((c) => c.MODEL_ID);

      const editOpts = {
        query: query.edit,
        vars: { artefacts, rootId: assignment.ROOT_ASSIGNMENT_ID, models: modelsIds },
      };

      const { editAssignment } = await graphql(editOpts);

      const statusOpts = {
        query: query.revision,
        vars: { status: 'Открыто', rootId: assignment.ROOT_ASSIGNMENT_ID },
      };

      const res = await graphql(statusOpts);

      if (editAssignment && res) {
        action.setStatus('complete');
        handleSuccessRevision(editAssignment);
      }
    } catch (e) {
      console.log(e);
      action.setStatus('error');
    } finally {
      setUploading(false);
    }
  };

  const toProps = {
    ...formMapping(data.inputArtefacts),
    handleSubmit,
    handleClose,
    open,
    loadingMessage: 'Сохранение в БД',
    errorMessage: 'Ошибка',
    submitButtonMessage: 'Вернуть на доработку',
    disable: uploading,
  };

  return <ModalForm {...toProps} />;
};

export default withFetch(Form);
