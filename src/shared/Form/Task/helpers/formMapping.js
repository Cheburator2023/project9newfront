import moment from 'moment';
import * as Yup from 'yup';

const isFile = (d) => d.split('file').length > 1 && d !== 'file_link';

const fieldMapping = (artefact) => ({
  artefact_id: artefact.ARTEFACT_ID,
  id: `artefact-${artefact.ARTEFACT_ID}`,
  require: artefact.ARTEFACT_IO_TYPE !== 2 && artefact.IS_REQUIRED_FLG,
  key: artefact.ARTEFACT_ID,
  tech: artefact.ARTEFACT_TECH_LABEL,
  disabled: artefact.ARTEFACT_IO_TYPE === 2,
  multi: artefact.IS_MULTI_FILL_FLG === 1,
  context: artefact.ARTEFACT_CONTEXT ? artefact.ARTEFACT_CONTEXT.replace(' ', '').split(',') : null,
  label: isFile(artefact.ARTEFACT_TYPE_DESC) ? artefact.ARTEFACT_LABEL : artefact.ARTEFACT_DESC,
  helperText: isFile(artefact.ARTEFACT_TYPE_DESC) ? artefact.ARTEFACT_DESC : artefact.ARTEFACT_LABEL,
  hint: artefact.ARTEFACT_HINT,
  type: isFile(artefact.ARTEFACT_TYPE_DESC) ? 'file' : artefact.ARTEFACT_TYPE_DESC,
  is_class_flg: artefact.IS_CLASS_FLG,
  id_default_value_flg: artefact.IS_DEFAULT_VALUE_FLG,
  default_value: artefact.ARTEFACT_DEFAULT_VALUE,
  values: artefact.VALUES.map((item) => ({
    label: item.ARTEFACT_VALUE,
    value: item.ARTEFACT_VALUE_ID,
    parent: item.ARTEFACT_PARENT_VALUE_ID,
  })).reduce((prev, v) => {
    if (prev.filter((item) => item.value === v.value).length > 0) return prev;
    prev.push(v);
    return prev;
  }, []),
  current: artefact.CURRENT_VALUES,
  pattern: artefact.ARTEFACT_REGULAR_EXPRESSION,
});

const initialValue = (artefact) => {
  let defaultValue = null;
  if (artefact.CURRENT_VALUES.length) {
    switch (artefact.ARTEFACT_TYPE_DESC) {
      case 'dropdown':
        if (artefact.IS_CLASS_FLG) {
          defaultValue = artefact.CURRENT_VALUES.map((item) => item.ARTEFACT_VALUE_ID);
          // eslint-disable-next-line prefer-destructuring
        } else defaultValue = artefact.CURRENT_VALUES.map((item) => item.ARTEFACT_VALUE_ID)[0];
        break;
      case 'multi-dropdown':
        defaultValue = artefact.CURRENT_VALUES.map((item) => item.ARTEFACT_VALUE_ID).filter(
          (item, index, arr) => arr.indexOf(item) === index,
        );
        break;
      case 'type_model':
        defaultValue = artefact.CURRENT_VALUES.reduce(
          (acc, { ARTEFACT_STRING_VALUE }) => ({ ...acc, [ARTEFACT_STRING_VALUE]: null }),
          {},
        );
        break;
      case 'boolean':
        defaultValue = artefact.CURRENT_VALUES[0].ARTEFACT_STRING_VALUE === 'true';
        break;
      case 'date_iso8601':
      case 'retro-date':
      case 'date':
        defaultValue = artefact.CURRENT_VALUES[0].ARTEFACT_STRING_VALUE;
        break;
      case 'file_object_storage':
      case 'file_git':
      case 'file_nexus':
      case 'file':
      case 'file_link':
        defaultValue = {
          type: 'value',
          content: {
            name:
              artefact.CURRENT_VALUES[0].ARTEFACT_ORIGINAL_VALUE || artefact.CURRENT_VALUES[0].ARTEFACT_STRING_VALUE,
            value: artefact.CURRENT_VALUES[0].ARTEFACT_STRING_VALUE,
          },
        };
        break;
      default:
        defaultValue =
          artefact.CURRENT_VALUES[0].ARTEFACT_VALUE_ID ||
          artefact.CURRENT_VALUES[0].ARTEFACT_ORIGINAL_VALUE ||
          artefact.CURRENT_VALUES[0].ARTEFACT_STRING_VALUE;
    }
  } else {
    switch (artefact.ARTEFACT_TYPE_DESC) {
      case 'dropdown':
        if (artefact.IS_CLASS_FLG) {
          defaultValue = [];
          break;
        }
        defaultValue = artefact.VALUES.length > 0 ? artefact.VALUES[0].ARTEFACT_VALUE_ID : '';
        break;
      case 'multi-dropdown':
        defaultValue = [];
        break;
      case 'retro-date':
      case 'date':
        defaultValue = moment().format('DD.MM.YYYY HH:mm').toString();
        console.log(defaultValue);
        break;
      case 'date_iso8601':
        defaultValue = moment().add(7, 'days').format('YYYY-MM-DDTHH:mm:ss+03:00').toString();
        break;
      case 'boolean':
        defaultValue = false;
        break;
      default:
        defaultValue = '';
    }
  }
  return defaultValue;
};

export default (artefacts) =>
  artefacts.reduce(
    (prev, artefact) => {
      const field = fieldMapping(artefact);

      // Form field
      prev.fields.push(field);

      // Initilal Value
      prev.initialValues[field.id] = initialValue(artefact);

      // Validation
      prev.validationSchema[field.id] = Yup.mixed();
      if (field.require) prev.validationSchema[field.id] = prev.validationSchema[field.id].required('Обязательный');

      if ((['multi-dropdown', 'type-model'].includes(field.type) || artefact.IS_CLASS_FLG === 1) && field.require)
        prev.validationSchema[field.id] = Yup.array().min(1);

      return prev;
    },
    {
      initialValues: {},
      validationSchema: {},
      fields: [],
    },
  );
