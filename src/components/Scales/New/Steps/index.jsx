import { Button, LinearProgress, Step, StepContent, StepLabel, Stepper, Typography } from '@material-ui/core';
import { Edit } from '@material-ui/icons';
import { useFormikContext } from 'formik';
import moment from 'moment';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import ActiveStep from './ActiveStep';
import CompletedStep from './CompletedStep';
import useStyles from './styles';

import { SUM_MF_PREFIX } from '../../../AppLayout/Layout/constants';

const Steps = ({
  riskScales,
  initialValues,
  values,
  errors,
  setFieldValue,
  setFieldTouched,
  submitForm,
  newScale,
  resetForm,
  status,
  fields,
  handleBlur,
  touched,
}) => {
  const {
    values: { RISK_SCALE_PARENT_ID },
  } = useFormikContext();
  const [activeStep, setActiveStep] = useState(0);
  const classes = useStyles();
  const steps = fields.reduce((prev, curr) => {
    if (prev.indexOf(curr.page) < 0) prev.push(curr.page);
    return prev;
  }, []);
  const [completed, setCompleted] = useState({});
  const [updatedFields, setUpdatedFields] = useState(fields);

  useEffect(() => {
    if (RISK_SCALE_PARENT_ID.trim()) {
      const parentScale = riskScales.filter(({ ROOT_RISK_SCALE_ID }) => ROOT_RISK_SCALE_ID === RISK_SCALE_PARENT_ID);
      parentScale.forEach(({ ARTEFACTS, RANKS, RELATED_MODELS }) => {
        ARTEFACTS.forEach(({ ARTEFACT_TECH_LABEL, ARTEFACT_TYPE_DESC, VALUES }) => {
          /**
           * Copying artifact values from the parent scale
           */
          if (ARTEFACT_TYPE_DESC === 'dropdown') {
            setFieldValue(ARTEFACT_TECH_LABEL, VALUES[0].ARTEFACT_VALUE_ID || '');
          } else {
            setFieldValue(ARTEFACT_TECH_LABEL, VALUES[0].ARTEFACT_STRING_VALUE || '');
          }

          /**
           * Update sub risk scale start dade (parent risk_scale_start_date + 1 day)
           */
          if (ARTEFACT_TECH_LABEL === 'risk_scale_start_date') {
            setFieldValue(
              'risk_scale_start_date',
              moment(VALUES[0].ARTEFACT_STRING_VALUE).add(1, 'days').format('YYYY-MM-DD'),
            );
            setUpdatedFields(
              fields.map((field) =>
                field.id === 'risk_scale_start_date'
                  ? {
                      ...field,
                      minDateOff: false,
                      minDate: moment(VALUES[0].ARTEFACT_STRING_VALUE).add(1, 'days').toDate(),
                    }
                  : field,
              ),
            );
          }
        });
        /**
         * Copying RISK_SCALE_RANGS values from the parent scale
         */
        setFieldValue(
          'RISK_SCALE_RANGS',
          RANKS.map((rank) => {
            /**
             * Copying data without extra fields, such as __typename
             */
            const asArray = Object.entries(rank);
            const filtered = asArray.filter(
              ([key]) => key !== '__typename' && key !== 'ROOT_RISK_SCALE_ID' && key !== 'SYS_SCALE_RANK_ID',
            );
            return Object.fromEntries(filtered);
          }),
        );
        /**
         * Copying RISK_SCALE_MODELS identifiers from the parent scale
         */
        setFieldValue(
          'RISK_SCALE_MODELS',
          RELATED_MODELS.map(({ MODEL_ID }) => MODEL_ID),
        );
      });
    }
  }, [RISK_SCALE_PARENT_ID]);

  /**
   * For validation to work correctly
   */
  useEffect(() => {
    setFieldTouched();
  }, [activeStep]);

  /**
   * Event handler for resetting fields to default values
   */
  const handleClearStepFields = (dropFields) => {
    dropFields.forEach(({ id }) => {
      setFieldValue(id, initialValues[id]);
    });
  };

  const buttonContent = (s) => {
    if (s === 'loading')
      return (
        <div>
          <Typography>Создание шкалы</Typography>
          <LinearProgress />
        </div>
      );
    if (s === 'success')
      return (
        <div>
          <Link to={`${SUM_MF_PREFIX}/scale/element/${newScale}`}>
            <Button variant="contained" color="primary" onClick={resetForm} style={{ marginRight: 16 }}>
              Перейти к шкале
            </Button>
          </Link>
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              resetForm();
              setActiveStep(0);
              setCompleted({});
            }}
          >
            Создать новую шкалу
          </Button>
        </div>
      );
    return (
      <Button onClick={submitForm} variant="contained" color="primary">
        Создать шкалу
      </Button>
    );
  };
  return (
    <>
      <Stepper activeStep={activeStep} orientation="vertical" className={classes.stepper}>
        {steps.map((label, index) => (
          <Step key={`${label}`} active className={classes.step}>
            <StepLabel classes={{ label: classes.label }} className={classes.labelContainer}>
              {label}
              {completed[index] && index !== activeStep && (
                <Edit onMouseDown={() => setActiveStep(index)} className={classes.editIcon} />
              )}
            </StepLabel>
            <StepContent className={classes.content}>
              {index !== activeStep && completed[index] && (
                <CompletedStep
                  fields={fields
                    .filter((f) => f.page === steps[index])
                    .map((i) => ({
                      ...i,
                      value: values[i.id],
                    }))}
                />
              )}
              {index === activeStep && (
                <ActiveStep
                  setActiveStep={setActiveStep}
                  completed={completed}
                  index={index}
                  fields={updatedFields.filter((f) => f.page === steps[activeStep])}
                  setFieldValue={setFieldValue}
                  errors={errors}
                  values={values}
                  steps={steps}
                  activeStep={activeStep}
                  handleClearStepFields={handleClearStepFields}
                  setCompleted={setCompleted}
                  handleBlur={handleBlur}
                  touched={touched}
                />
              )}
            </StepContent>
          </Step>
        ))}
      </Stepper>
      {activeStep === steps.length && buttonContent(status)}
    </>
  );
};

export default Steps;
