import { Button, Typography, LinearProgress } from '@material-ui/core';
import { Formik, Form, FastField } from 'formik';
import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import * as Yup from 'yup';

import inputArtefact from './inputArtefact';
import { classificatroMapping, fields, mipmField, parentModel, businessCustomerField } from './mapping';

import query from './query';

import { withFetch } from '../../../../shared/FetchProvider';
import InputField from '../../../../shared/Form/Input';

import { SUM_MF_PREFIX } from '../../../AppLayout/Layout/constants';
import { UserContext } from '../../../AppLayout/Layout/UserContext';

const NewModelForm = ({ data, graphql }) => {
  const user = useContext(UserContext);
  const newModelFormFields = [...fields];

  if (user.groups.includes('ds')) newModelFormFields.push(mipmField);

  newModelFormFields.push(
    parentModel(data.cards),
    businessCustomerField,
    ...data.classificators.map(classificatroMapping),
  );

  const [formFields, setFormFields] = useState(newModelFormFields);
  const [newModel, setNewModel] = useState(null);

  useEffect(() => {
    const newFields = [...fields];

    if (user.groups.includes('ds')) newFields.push(mipmField);

    newFields.push(parentModel(data.cards), businessCustomerField, ...data.classificators.map(classificatroMapping));
    setFormFields(newFields);
  }, [data]);

  const { initialValues, validationSchema } = formFields.reduce(
    (prev, item) => {
      prev.initialValues[item.id] = ['text', 'user'].includes(item.type) ? '' : [];

      if (item.id === 'PARENT_MODEL_ID') prev.initialValues[item.id] = '';

      prev.validationSchema[item.id] = Yup.mixed();

      if (item.require) prev.validationSchema[item.id] = prev.validationSchema[item.id].required('Обязательный');

      if ([7, 781].includes(item.key)) {
        prev.validationSchema[item.id] = Yup.array().required('required').min(1).max(1);
      }

      if (item.key === 6) {
        prev.validationSchema[item.id] = Yup.array().required('required').min(1);
      }

      return prev;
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
        const artefacts = inputArtefact(data.classificators, v);

        if (user.groups.includes('mipm')) v.MIPM = user.preferred_username;
        const vars = { ...v, ARTEFACTS: artefacts };
        vars.business_customer = typeof vars.business_customer === typeof [] ? '' : vars.business_customer;

        a.setStatus('loading');
        const result = await graphql({ query, vars }).catch((e) => {
          console.log(e);
          a.setStatus('error');
        });

        if (result?.newCard.ROOT_MODEL_ID) {
          a.setStatus('complete');
          setNewModel(result.newCard);
        }
      }}
    >
      {({ values, touched, errors, setFieldValue, submitForm, resetForm, status }) => (
        <Form>
          {formFields
            .filter((f, i, arr) => arr.findIndex((a) => a.id === f.id) === i)
            .map((inputProps) => {
              inputProps.value = values[inputProps.id];
              inputProps.onChange = (e) => {
                setFieldValue(inputProps.id, e.target.value);
              };
              inputProps.touched = touched[inputProps.id];
              inputProps.errors = errors[inputProps.id];
              return (
                <FastField name={inputProps.id} key={inputProps.id}>
                  {() => (
                    <InputField key={inputProps.id} inputProps={inputProps} />
                  )}
                </FastField>
              );
            })}
          {status === 'loading' && (
            <div>
              <Typography>Создание модели</Typography>
              <LinearProgress />
            </div>
          )}
          {!['loading', 'complete'].includes(status) && <Typography gutterBottom>{status}</Typography>}
          {status !== 'loading' && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {status !== 'complete' && (
                <Button variant="contained" color="primary" style={{ width: '30%' }} onClick={submitForm}>
                  Создать модель
                </Button>
              )}
              {status !== 'complete' && (
                <Button variant="contained" color="secondary" style={{ width: '30%' }} onClick={resetForm}>
                  Очистить
                </Button>
              )}
              {status === 'complete' && newModel && (
                <Link
                  to={`${SUM_MF_PREFIX}/model/${newModel.ROOT_MODEL_ID}/${newModel.MODEL_VERSION}/main`}
                  style={{ width: '30%' }}
                >
                  <Button variant="contained" color="primary" onClick={resetForm} style={{ width: '100%' }}>
                    Перейти к модели
                  </Button>
                </Link>
              )}
              {status === 'complete' && (
                <Button variant="contained" color="primary" style={{ width: '30%' }} onClick={resetForm}>
                  Создать новую модель
                </Button>
              )}
            </div>
          )}
        </Form>
      )}
    </Formik>
  );
};

export default withFetch(NewModelForm);
