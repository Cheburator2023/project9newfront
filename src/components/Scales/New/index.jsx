import { useQuery, useMutation } from '@apollo/client';
import { Formik } from 'formik';
import moment from 'moment';
import React, { useState } from 'react';
import * as Yup from 'yup';

import {
  baseInformationFields,
  baseInformationMappingFields,
  initialValue,
  inputArtefact,
  mappingRang,
  modelsField,
  scaleAttributesMappingFields,
} from './helpers';
import { ADD_RISK_SCALE, ADD_RISK_SCALE_ARTEFACT, EDIT_RISK_SCALE, DELETE_MODELS } from './mutations';
import { GET_RISK_SCALE_INPUT_ARTEFACTS } from './queries';
import Steps from './Steps';

import { GET_RISK_SCALES } from '../Active/queries';

const NewScale = () => {
  const [newScale, setNewScale] = useState(null);
  const { data } = useQuery(GET_RISK_SCALE_INPUT_ARTEFACTS);
  const { data: riskScalesData, refetch } = useQuery(GET_RISK_SCALES);

  const [addRiskScale] = useMutation(ADD_RISK_SCALE, {
    onCompleted: () => {
      // Refetch scales list for table rows updating
      refetch();
    },
  });

  const [addRiskScaleArtefact] = useMutation(ADD_RISK_SCALE_ARTEFACT, {
    onCompleted: () => {
      refetch();
    },
  });

  const [editRiskScale] = useMutation(EDIT_RISK_SCALE, {
    onCompleted: () => {
      refetch();
    },
  });

  const [deleteModels] = useMutation(DELETE_MODELS, {
    onCompleted: () => {
      refetch();
    },
  });

  if (!data || !riskScalesData) {
    return null;
  }

  /**
   * Allow only active scales
   */
  const filteredRiskScales = riskScalesData.riskScales.filter(
    ({ RISK_SCALE_IS_ACTIVE_FLG }) => RISK_SCALE_IS_ACTIVE_FLG === '1',
  );

  /**
   * The artifact with ID 301 (risk_scale_end_date) is not available for editing and is not displayed to the user.
   * This artifact is filled in automatically when the form is saved.
   */
  const filteredRiskScaleInputArtefacts = data.riskScaleInputArtefacts.filter((item) => item.ARTEFACT_ID !== 301);
  const newFields = [
    ...baseInformationFields,
    ...baseInformationMappingFields(riskScalesData.riskScales),
    ...scaleAttributesMappingFields(filteredRiskScaleInputArtefacts),
    ...mappingRang,
    ...modelsField,
  ];
  const { initialValues, validationSchema } = newFields.reduce(
    (prev, item) => {
      prev.initialValues[item.id] = initialValue(item);

      prev.validationSchema[item.id] = Yup.mixed();
      if (item.require) prev.validationSchema[item.id] = prev.validationSchema[item.id].required('Обязательный');

      if (item.type === 'RangTable') prev.validationSchema[item.id] = Yup.array().min(1);

      return prev;
    },
    {
      initialValues: {},
      validationSchema: {},
    },
  );

  const handleSubmit = async (v, a) => {
    const artefacts = inputArtefact(data.riskScaleInputArtefacts, v);
    const parentScale = riskScalesData.riskScales.find(
      ({ ROOT_RISK_SCALE_ID }) => ROOT_RISK_SCALE_ID === v.RISK_SCALE_PARENT_ID,
    );

    a.setStatus('loading');

    /**
     * Add new risk scale
     */
    const vars = {
      RISK_SCALE_NAME: v.RISK_SCALE_NAME,
      RISK_SCALE_DESC: v.RISK_SCALE_DESC,
      RISK_SCALE_MODELS: v.RISK_SCALE_MODELS || [],
      RISK_SCALE_RANGS: v.RISK_SCALE_RANGS || [],
      ARTEFACTS: artefacts,
      VERSION: parentScale ? Number(parentScale.VERSION) + 1 : 1,
      PARENT_SCALE_ID: Number(v.RISK_SCALE_PARENT_ID),
    };
    const result = await addRiskScale({ variables: { ...vars } }).catch(() => {
      a.setStatus('error');
    });

    if (result.data?.newRiskScale) {
      /**
       * Update parent risk scale status
       */
      await editRiskScale({
        variables: {
          ROOT_RISK_SCALE_ID: Number(v.RISK_SCALE_PARENT_ID),
          RISK_SCALE_STATUS: 0,
        },
      });

      /**
       * Update parent risk scale end date
       */
      if (parentScale) {
        if (!parentScale?.ARTEFACTS.some(({ ARTEFACT_TECH_LABEL }) => ARTEFACT_TECH_LABEL === 'risk_scale_end_date')) {
          const getParentScaleEndDate = (date) => {
            const currentDate = moment().format('YYYY-MM-DD');

            if (moment(date).isBefore(currentDate)) {
              return moment().format('YYYY-MM-DD');
            }
            return moment(date).subtract(1, 'days').format('YYYY-MM-DD');
          };

          await addRiskScaleArtefact({
            variables: {
              data: {
                ARTEFACT_TECH_LABEL: 'risk_scale_end_date',
                ARTEFACT_ID: 301,
                ARTEFACT_VALUE_ID: null,
                ARTEFACT_STRING_VALUE: getParentScaleEndDate(v.risk_scale_start_date),
              },
              ROOT_RISK_SCALE_ID: Number(v.RISK_SCALE_PARENT_ID),
            },
          });
        }

        await deleteModels({
          variables: {
            ROOT_RISK_SCALE_ID: Number(v.RISK_SCALE_PARENT_ID),
            RISK_SCALE_MODELS: parentScale?.RELATED_MODELS.map(({ MODEL_ID }) => MODEL_ID),
          },
        });
      }

      a.setStatus('success');
      setNewScale(result.data.newRiskScale);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={Yup.object(validationSchema)}
      onSubmit={handleSubmit}
      validateOnMount
    >
      {({ values, errors, setFieldValue, setFieldTouched, submitForm, resetForm, status, handleBlur, touched }) => (
        <Steps
          riskScales={filteredRiskScales}
          initialValues={initialValues}
          values={values}
          errors={errors}
          setFieldValue={setFieldValue}
          setFieldTouched={setFieldTouched}
          submitForm={submitForm}
          resetForm={resetForm}
          status={status}
          fields={newFields}
          newScale={newScale}
          handleBlur={handleBlur}
          touched={touched}
        />
      )}
    </Formik>
  );
};

export default NewScale;
