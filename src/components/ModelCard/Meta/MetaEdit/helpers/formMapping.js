import * as Yup from 'yup';

const presetValues = {
  MODEL_NAME: {
    label: 'Название Модели / Алгоритма',
    helperText: 'Название Модели / Алгоритма',
  },
  MODEL_DESC: {
    label: 'Описание Модели',
    helperText: 'Описание Модели',
  },
};

const mapField = ({ key, value }) => {
  const formattedField = {
    id: key,
    type: 'text',
    require: true,
  };

  return {
    ...Object.assign(formattedField, presetValues[key]),
    initialValues: {
      [formattedField.id]: value,
    },
  };
};

/**
 * Маппинг артефакта в значения поля.
 */
export const fieldMapping = (meta, possibleValues) => {
  const { id, value, initialValues, ...rest } = mapField(meta, possibleValues);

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
