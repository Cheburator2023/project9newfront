import * as Yup from 'yup';

const mapField = ({ ARTEFACT_ID, ARTEFACT_DESC, ARTEFACT_LABEL, ARTEFACT_TYPE_DESC, VALUES }, possibleValues) => {
  const formattedField = {
    id: `artefact-${ARTEFACT_ID}`,
    require: true,
    key: ARTEFACT_ID,
    label: ARTEFACT_DESC,
    helperText: ARTEFACT_LABEL,
    type: ARTEFACT_TYPE_DESC,
  };

  switch (ARTEFACT_TYPE_DESC) {
    case 'dropdown': {
      const initialValue = VALUES.length ? VALUES[0].ARTEFACT_VALUE_ID : null;

      return {
        ...formattedField,
        values: possibleValues.map((item) => ({
          label: item.ARTEFACT_VALUE,
          value: item.ARTEFACT_VALUE_ID,
          parent: item.ARTEFACT_PARENT_VALUE_ID,
        })),
        initialValues: {
          [formattedField.id]: initialValue,
        },
      };
    }
    default: {
      const initialValue = VALUES.length ? VALUES[0].ARTEFACT_STRING_VALUE || VALUES[0].ARTEFACT_VALUE : null;

      return {
        ...formattedField,
        initialValues: {
          [formattedField.id]: initialValue,
        },
      };
    }
  }
};

const mapArtefact = (
  { ARTEFACT_ID, ARTEFACT_TECH_LABEL, ARTEFACT_VALUE_ID = null, ARTEFACT_ORIGINAL_VALUE = null, ARTEFACT_TYPE_DESC },
  { value = '', key, values },
) => {
  if (ARTEFACT_TYPE_DESC === 'dropdown') {
    return {
      ARTEFACT_ID: key,
      ARTEFACT_TECH_LABEL,
      ARTEFACT_VALUE_ID: value,
      ARTEFACT_STRING_VALUE: values.filter((val) => val.value === value)[0].label,
      ARTEFACT_ORIGINAL_VALUE: null,
    };
  }

  return {
    ARTEFACT_ID,
    ARTEFACT_STRING_VALUE: value,
    ARTEFACT_TECH_LABEL,
    ARTEFACT_VALUE_ID,
    ARTEFACT_ORIGINAL_VALUE,
  };
};

/**
 * Маппинг заполненных значений формы в артефакты.
 */
export const artefactMapping = (artefact, fields) =>
  mapArtefact(
    artefact,
    fields.find(({ key }) => artefact.ARTEFACT_ID === key),
  );

/**
 * Маппинг артефакта в значения поля.
 */
export const fieldMapping = (artefact, possibleValues) => {
  const { id, value, initialValues, ...rest } = mapField(artefact, possibleValues);

  const validationSchema = {
    [id]: Yup.mixed()
      .required('Обязательный')
      .test(
        'isNotInitial',
        'Новое значение не должно совпадать со старым',
        (valueToValidate) => initialValues[id] !== valueToValidate,
      ),
  };

  return {
    initialValues,
    validationSchema,
    fields: [
      {
        id,
        value,
        ...rest,
      },
    ],
  };
};
