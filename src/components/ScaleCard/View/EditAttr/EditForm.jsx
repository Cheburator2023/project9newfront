import { useQuery } from '@apollo/client';
import { IconButton } from '@material-ui/core';
import { Done, Close } from '@material-ui/icons';
import { Form, Formik } from 'formik';
import React from 'react';

import InputField from '../../../../shared/Form/Input';
import { GET_POSSIBLE_VALUES } from '../../queries';

export function EditForm({ field, required, edited, instId, setEdited, editArtefact }) {
  field.inputProps.id = String(edited.id);
  field.inputProps.required = required;

  const { data } = useQuery(GET_POSSIBLE_VALUES, {
    variables: { id: +field.inputProps.id },
    pollInterval: 30000,
  });

  if (!data) {
    return null;
  }

  if (field.inputProps.type === 'dropdown') {
    field.inputProps.values = data?.possibleValues.map((i) => ({
      value: i?.ARTEFACT_VALUE_ID,
      label: i?.ARTEFACT_VALUE,
    }));
  }

  const handleSubmit = (v) => {
    editArtefact({
      rootRiskScaleId: instId,
      artefactId: edited.id,
      artefactValueId: field.inputProps.type === 'dropdown' ? v[field.inputProps.id] : null,
      artefactStringValue:
        field.inputProps.type === 'dropdown'
          ? field.inputProps.values.find((val) => val.value === v[field.inputProps.id]).label
          : v[field.inputProps.id],
    })
      .then(() => {
        setEdited(false);
      })
      .catch((e) => {
        console.log(e);
      });
  };

  return (
    <Formik
      initialValues={{
        [field.inputProps.id]:
          field.inputProps.type === 'dropdown'
            ? +field.inputProps.values.find((v) => v.label === edited.value).value
            : edited.value || '',
      }}
      onSubmit={handleSubmit}
    >
      {({ values, setFieldValue, submitForm }) => {
        field.inputProps.value = values[field.inputProps.id];
        field.inputProps.error = (required && field.inputProps.value === '') || field.inputProps.value === edited.value;

        field.inputProps.onChange = (e) => {
          setFieldValue(field.inputProps.id, e.target.value);
        };

        return (
          <Form
            style={{
              display: 'flex',
              width: '100%',
            }}
          >
            <InputField {...field} disableMargin />
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <IconButton data-test-id="scaleMetaCancelEdit" size="small" onClick={() => setEdited({})}>
                <Close fontSize="small" />
              </IconButton>
              {!field.inputProps.error && (
                <IconButton data-test-id="scaleMetaConfirmEdit" size="small" onClick={submitForm}>
                  <Done fontSize="small" />
                </IconButton>
              )}
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}
