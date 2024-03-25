import { Button, IconButton, LinearProgress, Paper, Tooltip, Typography } from '@material-ui/core';
import { ClearAll, Close } from '@material-ui/icons';
import { Form, Formik } from 'formik';
import React, { useState } from 'react';
import * as Yup from 'yup';

import { initFields, toggleFields } from './mapping';

import query from './query';

import makeStyles from './styles';

import { withFetch } from '../../../../shared/FetchProvider';
import InputField from '../../../../shared/Form/Input';
import Modal from '../../../../shared/Modal';

import { initValue } from '../../helpers/formMapping';
import inputArtefact from '../../helpers/inputArtefact';
import mapAssignmentArtefactToInput from '../../helpers/mapAssignmentArtefactToInput';
import uploadFiles from '../../helpers/uploadFiles';

const EditForm = ({ assignment, models, data, open, handleClose, graphql, api, handleSuccessEdit }) => {
  const [uploading, setUploading] = useState(false);
  const classes = makeStyles();

  const [formFields, setFormFields] = useState(initFields(data.inputArtefacts));
  const [newAssignmentVer, setNewAssignmentVer] = useState(null);

  const { toggleArtefactId, getToggleableFieldKey } = toggleFields;

  const { initialValues, validationSchema } = formFields.reduce(
    (acc, item) => {
      acc.initialValues[item.id] = initValue(item, assignment.ARTEFACTS, models);

      acc.validationSchema[item.id] = Yup.mixed();

      if (item.require && item.key === getToggleableFieldKey(true)) {
        acc.validationSchema[item.id] = acc.validationSchema[item.id].when(toggleArtefactId, (a, schema) =>
          a ? schema : schema.required('Обязательный'),
        );
        return acc;
      }

      if (item.require && item.key === getToggleableFieldKey(false)) {
        acc.validationSchema[item.id] = acc.validationSchema[item.id].when(toggleArtefactId, (a, schema) =>
          a ? schema.required('Обязательный') : schema,
        );
        return acc;
      }

      if (item.require) acc.validationSchema[item.id] = acc.validationSchema[item.id].required('Обязательный');

      if (['multi-dropdown', 'model-assignment'].includes(item.type) && item.require)
        acc.validationSchema[item.id] = Yup.array().min(1);

      return acc;
    },
    {
      initialValues: {},
      validationSchema: {},
    },
  );

  return (
    <Modal open={open} handleClose={handleClose} disableEscape={uploading}>
      <Paper>
        <Formik
          initialValues={initialValues}
          validationSchema={Yup.object(validationSchema)}
          onSubmit={async (v, a) => {
            try {
              a.setStatus('loading');
              setUploading(true);

              const files = formFields
                .filter((f) => f.type === 'file' && v[f.id]?.type === 'file')
                .map((f) => {
                  f.file = v[f.id].content;
                  return f;
                });

              const artefacts = inputArtefact(
                formFields.filter(
                  (f) =>
                    f.key !== getToggleableFieldKey(v[toggleArtefactId]) &&
                    (f.type !== 'file' || v[f.id]?.type === 'value'),
                ),
                v,
                files,
              );

              const models = v['artefact-684'].map(([id, alias]) => id);

              artefacts.push(
                // eslint-disable-next-line no-prototype-builtins
                ...assignment.ARTEFACTS.filter((a) => !v.hasOwnProperty(`artefact-${a.ARTEFACT_ID}`)).reduce(
                  (acc, a) => [...acc, ...mapAssignmentArtefactToInput(a)],
                  [],
                ),
              );

              const vars = { artefacts, rootId: assignment.ROOT_ASSIGNMENT_ID, models };
              const { editAssignment } = await graphql({ query, vars });

              const uploadStatus = await uploadFiles(files, api, assignment.ROOT_ASSIGNMENT_ID);
              if (uploadStatus && editAssignment) {
                a.setStatus('complete');
                console.log(editAssignment);
                setNewAssignmentVer(editAssignment);
              }
            } catch (e) {
              console.log(e);
              a.setStatus('error');
            } finally {
              setUploading(false);
            }
          }}
        >
          {({ values, touched, errors, setFieldValue, submitForm, resetForm, status }) => (
            <div className={classes.root}>
              <div className={classes.action}>
                <div className={classes.grow} />
                <Tooltip title="Сбросить форму">
                  <IconButton onClick={resetForm} disabled={uploading}>
                    <ClearAll />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Закрыть окно">
                  <IconButton onClick={handleClose} disabled={uploading}>
                    <Close />
                  </IconButton>
                </Tooltip>
              </div>
              <Form className={classes.form}>
                {formFields
                  .filter((f) => f.key !== getToggleableFieldKey(values[toggleArtefactId]))
                  .map((inputProps) => {
                    inputProps.value = values[inputProps.id];
                    inputProps.onChange = (e) => {
                      setFieldValue(inputProps.id, e.target.value);
                    };
                    inputProps.touched = touched[inputProps.id];
                    inputProps.errors = errors[inputProps.id];
                    inputProps.disabled = status === 'loading';
                    return <InputField key={inputProps.id} inputProps={inputProps} />;
                  })}
                {status === 'loading' && (
                  <div>
                    <Typography>Редактирование поручения</Typography>
                    <LinearProgress />
                  </div>
                )}
                {!['loading', 'complete'].includes(status) && <Typography gutterBottom>{status}</Typography>}
                {status !== 'loading' && (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    {status !== 'complete' && (
                      <>
                        <Button variant="contained" color="primary" style={{ width: '30%' }} onClick={submitForm}>
                          Изменить поручение
                        </Button>
                        <Button variant="contained" color="secondary" style={{ width: '30%' }} onClick={handleClose}>
                          Отменить
                        </Button>
                      </>
                    )}
                    {status === 'complete' && newAssignmentVer && handleSuccessEdit(newAssignmentVer)}
                  </div>
                )}
              </Form>
            </div>
          )}
        </Formik>
      </Paper>
    </Modal>
  );
};

export default withFetch(EditForm);
