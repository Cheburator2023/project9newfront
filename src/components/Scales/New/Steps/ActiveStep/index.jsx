import { Button } from '@material-ui/core';
import { Form } from 'formik';
import React from 'react';

import InputField from '../../../../../shared/Form/Input';

const ActiveStep = ({
  index,
  completed,
  setCompleted,
  values,
  errors,
  setFieldValue,
  fields,
  activeStep,
  setActiveStep,
  handleClearStepFields,
  steps,
  handleBlur,
  touched,
}) => (
  <>
    <Form>
      {fields.map((inputProps) => {
        inputProps.value = values[inputProps.id];
        inputProps.touched = touched[inputProps.id];
        inputProps.onBlur = handleBlur;
        inputProps.onChange = (e) => {
          setFieldValue(inputProps.id, e.target.value);
        };
        inputProps.errors = errors[inputProps.id];
        return <InputField key={inputProps.id} inputProps={inputProps} />;
      })}
    </Form>
    {completed[index] ? (
      <Button
        variant="contained"
        color="primary"
        onMouseDown={() => setActiveStep(Object.keys(completed).length)}
        style={{ marginRight: 8 }}
      >
        Сохранить
      </Button>
    ) : (
      <>
        {activeStep > 0 && (
          <Button
            onMouseDown={() => setActiveStep((prev) => prev - 1)}
            style={{
              marginRight: 8,
            }}
          >
            Назад
          </Button>
        )}
        <Button
          disabled={!!fields.filter((field) => errors[field.id] || (!values[field.id] && field.require)).length}
          variant="contained"
          color="primary"
          onMouseDown={() => {
            setActiveStep((prev) => prev + 1);
            setCompleted((prev) => ({
              ...prev,
              [index]: true,
            }));
          }}
        >
          {activeStep < steps.length - 1 ? 'Далее' : 'Завершить'}
        </Button>
        {activeStep === 1 && (
          <Button
            onMouseDown={() => handleClearStepFields(fields)}
            style={{
              float: 'right',
            }}
          >
            Очистить
          </Button>
        )}
      </>
    )}
  </>
);

export default ActiveStep;
