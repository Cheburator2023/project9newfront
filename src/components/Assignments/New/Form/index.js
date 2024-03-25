import { Button, Typography, LinearProgress } from '@material-ui/core';
import { Formik, Form } from 'formik';
import moment from 'moment';
import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';

import inputArtefact from './inputArtefact';
import { initValue, toggleFields, initFields } from './mapping';

import query from './query';
import uploadFiles from './uploadFiles';

import { withFetch } from '../../../../shared/FetchProvider';
import InputField from '../../../../shared/Form/Input';

const NewAssignmentForm = ({ data, graphql, api }) => {
  const navigate = useNavigate();

  const [formFields, setFormFields] = useState(initFields(data.inputArtefacts));
  const [newAssignment, setNewAssignment] = useState(null);

  const { toggleArtefactId, getToggleableFieldKey } = toggleFields;

  const { initialValues, validationSchema } = formFields.reduce(
    (acc, item) => {
      acc.initialValues[item.id] = initValue(item);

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
    <Formik
      initialValues={initialValues}
      validationSchema={Yup.object(validationSchema)}
      onSubmit={async (v, a) => {
        try {
          a.setStatus('loading');

          const artefacts = inputArtefact(
            formFields.filter((f) => f.key !== getToggleableFieldKey(v[toggleArtefactId]) && f.type !== 'file'),
            v,
          );

          const models = v['artefact-684'].map(([id, alias]) => id);

          const initialEndDate = artefacts.find(
            (a) => a.ARTEFACT_TECH_LABEL === 'assignment_end_date',
          )?.ARTEFACT_STRING_VALUE;

          const initialEndEvent = artefacts.find(
            (a) => a.ARTEFACT_TECH_LABEL === 'assignment_end_date_text',
          )?.ARTEFACT_STRING_VALUE;

          artefacts.push(...data.completeAssignmentInputArtefacts);

          const vars = { artefacts, models, initialEndDate, initialEndEvent };
          const { newAssignment } = await graphql({ query, vars });

          const files = formFields
            .filter((f) => f.type === 'file' && v[f.id]?.type === 'file')
            .map((f) => {
              f.file = v[f.id].content;
              return f;
            });

          const uploadStatus = await uploadFiles(files, api, newAssignment);
          console.log(uploadStatus);
          if (uploadStatus && newAssignment) {
            a.setStatus('complete');
            setNewAssignment(newAssignment);
          }
        } catch (e) {
          console.log(e);
          a.setStatus('error');
        }
      }}
    >
      {({ values, touched, errors, setFieldValue, submitForm, resetForm, status }) => (
        <Form>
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
              <Typography>Создание поручения</Typography>
              <LinearProgress />
            </div>
          )}
          {['error'].includes(status) && <Typography gutterBottom>Ошибка загрузки</Typography>}
          {status !== 'loading' && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {status !== 'complete' && (
                <>
                  <Button variant="contained" color="primary" style={{ width: '30%' }} onClick={submitForm}>
                    Создать поручение
                  </Button>
                  <Button variant="contained" color="secondary" style={{ width: '30%' }} onClick={resetForm}>
                    Очистить
                  </Button>
                </>
              )}
              {status === 'complete' && newAssignment && navigate('/assignment')}
            </div>
          )}
        </Form>
      )}
    </Formik>
  );
};

export default withFetch(NewAssignmentForm);
