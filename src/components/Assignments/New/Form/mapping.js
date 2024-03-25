import moment from 'moment';

import { fields } from './config';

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
  // eslint-disable-next-line no-nested-ternary
  type: isFile(artefact.ARTEFACT_TYPE_DESC)
    ? 'file'
    : ['assignment_model'].includes(artefact.ARTEFACT_TECH_LABEL)
    ? 'model-assignment'
    : artefact.ARTEFACT_TYPE_DESC,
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
  minDateOff: ['assignment_end_date'].includes(artefact.ARTEFACT_TECH_LABEL),
});

export const initValue = (artefact) => {
  const dataFormat = artefact.minDateOff ? 'YYYY-MM-DD' : 'DD.MM.YYYY HH:mm';

  switch (artefact.type) {
    case 'dropdown':
      if (artefact.is_class_flg) {
        return [];
      }
      return artefact.values.length ? artefact.values[0].value : '';
    case 'multi-dropdown':
    case 'model-assignment':
      return [];
    case 'date':
      return moment().format(dataFormat).toString();
    case 'boolean':
      return false;
    default:
      return '';
  }
};

export const toggleFields = {
  toggleArtefactId: `artefact-680`,
  getToggleableFieldKey: (status) => (status ? 681 : 688),
};

export const initFields = (inputArtefacts) =>
  fields.reduce((acc, field) => {
    const artefact = inputArtefacts.find((a) => a.ARTEFACT_TECH_LABEL === field);

    if (!artefact) return acc;

    return [...acc, fieldMapping(artefact)];
  }, []);
