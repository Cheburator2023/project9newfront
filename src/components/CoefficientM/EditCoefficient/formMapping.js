import * as Yup from 'yup';

export const fieldMapping = (data) => ({
  id: `coefficientM`,
  require: true,
  label: 'Укажите коэффициент М',
  helperText: 'Коэффициент М',
  type: 'text',
  value: data?.VALUE,
});

export default (artefact) => {
  const field = fieldMapping(artefact);

  const { id, value } = field;

  const initialValues = { [id]: value };
  const validationSchema = {
    [id]: Yup.number()
      .transform((_, val) => +String(val).replace(/,/, '.'))
      .required('Обязательный')
      .test('maxDigitsAfterDecimal', 'Число должно иметь не больше 4 знаков после запятой', (val) =>
        /^\d+(\.\d{1,4})?$/.test(val),
      ),
  };

  return {
    initialValues,
    validationSchema,
    fields: [field],
  };
};
