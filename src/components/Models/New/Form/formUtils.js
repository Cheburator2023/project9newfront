import * as Yup from 'yup';
import {
    FIELD_VALIDATION_RULES,
    USER_GROUPS,
    STATIC_FIELDS,
    STATIC_ARTIFACTS,
    MIPM_FIELD,
    BUSINESS_CUSTOMER_FIELD,
    CLASSIFICATOR_FIELDS_ORDER,
    createParentModelField,
    createClassificatorField
} from './formConfig';


/**
 * Builds form fields based on user permissions and data
 */
export const buildFormFields = (user, data) => {
  const fields = [];

  // Add static fields (they already have order property)
  fields.push(...STATIC_FIELDS);

  // Add static artifacts (fields that behave like artifacts but are always present)
  const staticArtifactFields = STATIC_ARTIFACTS.map((artefact, index) =>
    createClassificatorField(artefact, index)
  );
  fields.push(...staticArtifactFields);

  // Add conditional fields based on user groups
  if (user?.groups?.includes(USER_GROUPS.DS)) {
    fields.push(MIPM_FIELD);
  }

  // Add dynamic fields from data
  if (data?.cards) {
    fields.push(createParentModelField(data.cards));
  }

  fields.push(BUSINESS_CUSTOMER_FIELD);

  // Add classificator fields with proper ordering
  if (data?.classificators && Array.isArray(data.classificators)) {
    const classificatorFields = data.classificators.map((artefact, index) => {
        const base = CLASSIFICATOR_FIELDS_ORDER.find(item => item.ARTEFACT_ID === artefact.ARTEFACT_ID)
        const merged = base ? { ...base, ...artefact } : artefact

        return createClassificatorField(merged, STATIC_ARTIFACTS.length + index)
      }
    )

    fields.push(...classificatorFields)
  }

  // Sort fields by their order property
  return fields.sort((a, b) => (a.order || 999) - (b.order || 999));
};

/**
 * Generates initial values for form fields
 */
export const generateInitialValues = (fields) => {
  return fields.reduce((values, field) => {
    // Handle RFD fields - default to "Нет"
    if (field.type === 'RFD') {
      values[field.id] = 'Нет';
    }
    // Handle artifact fields (they should be text input, not arrays)
    else if (field.id.startsWith('artefact-')) {
      values[field.id] = '';
    } else if (['text', 'user', 'dbuser'].includes(field.type)) {
      values[field.id] = '';
    } else if (field.id === 'PARENT_MODEL_ID') {
      values[field.id] = '';
    } else {
      values[field.id] = [];
    }
    return values;
  }, {});
};

/**
 * Generates validation schema for form fields
 */
export const generateValidationSchema = (fields) => {
  return fields.reduce((schema, field) => {
    let fieldSchema = Yup.mixed();

    // Add required validation
    if (field.require) {
      fieldSchema = fieldSchema.required('Обязательный');
    }

    if (field.type === 'RFD') {
      fieldSchema = Yup.string()
        .test(
          'rfd-format',
          'RFD должен быть в формате "Нет" или "RFD-XXXX" (где XXXX - цифры)',
          (value) => {
            if (!value || value === 'Нет') return true;
            return /^RFD-\d+$/.test(value);
          }
        )
        .test(
          'rfd-required',
          'Обязательное поле. Укажите номер RFD или снимите галочку.',
          (value) => {
            if (field.require) {
              if (value === 'Нет') return true;
              if (!value || value.trim() === '' || value === 'RFD-') return false;
              return true;
            }
            return true;
          }
        );
    }
    // Add specific validation for dbuser fields
    else if (field.type === 'dbuser') {
      fieldSchema = Yup.string().required('Обязательный');
    }
    // Add specific validation rules based on field key
    else if (FIELD_VALIDATION_RULES.SINGLE_SELECTION.includes(field.key)) {
      fieldSchema = Yup.array().required('required').min(1).max(1);
    } else if (FIELD_VALIDATION_RULES.MULTI_SELECTION.includes(field.key)) {
      fieldSchema = Yup.array().required('required').min(1);
    }

    schema[field.id] = fieldSchema;
    return schema;
  }, {});
};

/**
 * Transforms form values to artefacts format
 */
export const transformFormValuesToArtefacts = (classificators, formValues) => {
  const allArtifacts = [];

  // Add static artifacts
  if (STATIC_ARTIFACTS) {
    STATIC_ARTIFACTS.forEach(artefact => {
      const value = formValues[`artefact-${artefact.ARTEFACT_ID}`];
      if (value) {
        allArtifacts.push({
          ARTEFACT_ID: artefact.ARTEFACT_ID,
          ARTEFACT_TECH_LABEL: artefact.ARTEFACT_TECH_LABEL,
          ARTEFACT_STRING_VALUE: value,
          ARTEFACT_VALUE_ID: null,
        });
      }
    });
  }

  // Add dynamic classificators
  if (classificators && Array.isArray(classificators)) {
    const dynamicArtifacts = classificators
      .reduce((artefacts, classificator) => {
        const values = formValues[`artefact-${classificator.ARTEFACT_ID}`];

        if (!values) return artefacts;

        const transformedValues = values.map((valueId) => {
          const value = classificator.VALUES?.find((val) => val.ARTEFACT_VALUE_ID === valueId);
          return {
            ARTEFACT_ID: classificator.ARTEFACT_ID,
            ARTEFACT_TECH_LABEL: classificator.ARTEFACT_TECH_LABEL,
            ARTEFACT_STRING_VALUE: value?.ARTEFACT_VALUE || '',
            ARTEFACT_VALUE_ID: valueId,
          };
        });

        artefacts.push(...transformedValues);
        return artefacts;
      }, [])
      .filter((item) => item.ARTEFACT_STRING_VALUE !== '' || item.ARTEFACT_VALUE_ID);

    allArtifacts.push(...dynamicArtifacts);
  }

  return allArtifacts;
};

/**
 * Prepares form data for submission
 */
export const prepareFormDataForSubmission = (formValues, user, artefacts) => {
  const submissionData = { ...formValues, ARTEFACTS: artefacts };

  // Set MIPM value based on user group
  if (user?.groups?.includes(USER_GROUPS.MIPM)) {
    submissionData.MIPM = user.preferred_username;
  }

  // Clean business_customer field
  if (typeof submissionData.business_customer === 'object') {
    submissionData.business_customer = '';
  }

  return submissionData;
};
