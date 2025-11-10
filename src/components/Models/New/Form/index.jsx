import { Button, Typography, LinearProgress } from '@material-ui/core';
import { Formik, Form, FastField } from 'formik';
import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import * as Yup from 'yup';

import { buildFormFields, generateInitialValues, generateValidationSchema, transformFormValuesToArtefacts, prepareFormDataForSubmission } from './formUtils';
import query from './query';

import { withFetch } from '../../../../shared/FetchProvider';
import InputField from '../../../../shared/Form/Input';

import { SUM_MF_PREFIX } from '../../../AppLayout/Layout/constants';
import { UserContext } from '../../../AppLayout/Layout/UserContext';

// --- Status Components ---
const LoadingStatus = () => (
  <div>
    <Typography>Создание модели</Typography>
    <LinearProgress />
  </div>
)

const SuccessButtons = ({ newModel, resetForm }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <Link
        to={`${SUM_MF_PREFIX}/model/${newModel.ROOT_MODEL_ID}/${newModel.MODEL_VERSION}/main`}
        style={{ width: '30%' }}
      >
        <Button variant="contained" color="primary" onClick={resetForm} style={{ width: '100%' }}>
          Перейти к модели
        </Button>
      </Link>
      <Button variant="contained" color="primary" style={{ width: '30%' }} onClick={resetForm}>
        Создать новую модель
      </Button>
    </div>
  )
}

const DefaultButtons = ({ submitForm, resetForm }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
    <Button variant="contained" color="primary" style={{ width: '30%' }} onClick={submitForm}>
      Создать модель
    </Button>
    <Button variant="contained" color="secondary" style={{ width: '30%' }} onClick={resetForm}>
      Очистить
    </Button>
  </div>
)

const StatusButtons = ({ status, newModel, submitForm, resetForm }) => {
  if (status === 'loading') {
    return <LoadingStatus />
  }

  if (status === 'complete' && newModel) {
    return <SuccessButtons newModel={newModel} resetForm={resetForm} />
  }

  return (
    <>
      {status === 'error' && <Typography gutterBottom>Ошибка создания модели</Typography>}
      <DefaultButtons submitForm={submitForm} resetForm={resetForm} />
    </>
  )
}

// --- Main Component ---

const NewModelForm = ({ data, graphql }) => {
  const user = useContext(UserContext);
  const [formFields, setFormFields] = useState([]);
  const [newModel, setNewModel] = useState(null);
  const [isBuildingFields, setIsBuildingFields] = useState(false);

  // Build form fields when data changes
  useEffect(() => {
    if (user && data) {
      setIsBuildingFields(true);
      const fields = buildFormFields(user, data);
      setFormFields(fields);
      setIsBuildingFields(false);
    }
  }, [user, data]);

  // Generate form configuration
  const initialValues = generateInitialValues(formFields);
  const validationSchema = Yup.object(generateValidationSchema(formFields));

  const handleSubmit = async (formValues, formikActions) => {
    try {
      formikActions.setStatus('loading');
      
      // Transform form data
      const artefacts = transformFormValuesToArtefacts(data?.classificators, formValues);
      const submissionData = prepareFormDataForSubmission(formValues, user, artefacts);

      // Submit to API
      const result = await graphql({ query, vars: submissionData });

      if (result?.newCard?.ROOT_MODEL_ID) {
        formikActions.setStatus('complete');
        setNewModel(result.newCard);
      } else {
        formikActions.setStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      formikActions.setStatus('error');
    }
  };

  // Don't render form if data is not available
  if (!data || !user) {
    return (
      <div>
        <Typography>Загрузка данных формы...</Typography>
        <LinearProgress />
      </div>
    );
  }

  // Don't render form if fields are being built or haven't been built yet
  if (isBuildingFields || formFields.length === 0) {
    return (
      <div>
        <Typography>Подготовка формы...</Typography>
        <LinearProgress />
      </div>
    );
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ values, touched, errors, setFieldValue, submitForm, resetForm, status }) => (
        <Form>
          {formFields
            .filter((field, index, array) => array.findIndex((f) => f.id === field.id) === index)
            .map((field) => {
              
              const inputProps = {
                ...field,
                value: values[field.id] !== undefined && values[field.id] !== null 
                  ? values[field.id] 
                  : (field.type === 'text' || field.type === 'user' || field.type === 'dbuser' || field.type === 'RFD' ? '' : []),
                onChange: (e) => setFieldValue(field.id, e.target.value),
                touched: touched[field.id],
                errors: errors[field.id],
              };

              return (
                <FastField name={field.id} key={field.id}>
                  {() => <InputField key={field.id} inputProps={inputProps} />}
                </FastField>
              );
            })}

          {/* Loading State */}
          {status === 'loading' && (
            <div>
              <Typography>Создание модели</Typography>
              <LinearProgress />
            </div>
          )}

          {/* Error State */}
          {status === 'error' && (
            <Typography gutterBottom color="error">
              Ошибка при создании модели. Попробуйте еще раз.
            </Typography>
          )}

          {/* Action Buttons */}
          {status !== 'loading' && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {status !== 'complete' && (
                <>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    style={{ width: '30%' }} 
                    onClick={submitForm}
                  >
                    Создать модель
                  </Button>
                  <Button 
                    variant="contained" 
                    color="secondary" 
                    style={{ width: '30%' }} 
                    onClick={resetForm}
                  >
                    Очистить
                  </Button>
                </>
              )}

              {/* Success State */}
              {status === 'complete' && newModel && (
                <Link
                  to={`${SUM_MF_PREFIX}/model/${newModel.ROOT_MODEL_ID}/${newModel.MODEL_VERSION}/main`}
                  style={{ width: '30%' }}
                >
                  <Button 
                    variant="contained" 
                    color="primary" 
                    onClick={resetForm} 
                    style={{ width: '100%' }}
                  >
                    Перейти к модели
                  </Button>
                </Link>
              )}

              {status === 'complete' && (
                <Button 
                  variant="contained" 
                  color="primary" 
                  style={{ width: '30%' }} 
                  onClick={resetForm}
                >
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
