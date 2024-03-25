import moment from 'moment';

const isFile = (d) => d.split('file').length > 1 && d !== 'file_link';

export const fieldMapping = (artefact) => ({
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
  current: artefact.CURRENT_VALUES,
  pattern: artefact.ARTEFACT_REGULAR_EXPRESSION,
  minDateOff: ['assignment_end_date'].includes(artefact.ARTEFACT_TECH_LABEL),
});

export const initValue = (item, artefacts, models) => {
  let artefact = artefacts.find((a) => a.ARTEFACT_ID === item.artefact_id);

  if (artefact?.ARTEFACT_TECH_LABEL === 'assignment_model') artefact.ARTEFACT_TYPE_DESC = 'model-assignment';

  if (artefact && isFile(artefact.ARTEFACT_TYPE_DESC) && !artefact.VALUES[0].ARTEFACT_STRING_VALUE) artefact = null;

  if (artefact) {
    switch (artefact.ARTEFACT_TYPE_DESC) {
      case 'dropdown':
        if (artefact.IS_CLASS_FLG) {
          return artefact.VALUES.map((item) => item.ARTEFACT_VALUE_ID);
        }
        return artefact.VALUES.map((item) => item.ARTEFACT_VALUE_ID)[0];
      case 'multi-dropdown':
        return artefact.VALUES.map((item) => item.ARTEFACT_VALUE_ID).filter(
          (item, index, arr) => arr.indexOf(item) === index,
        );
      case 'model-assignment':
        return artefact.VALUES.reduce((acc, v) => {
          const { ARTEFACT_STRING_VALUE: alias } = v;

          const id = models.find((m) => m.MODEL_ALIAS === alias)?.MODEL_ID;

          return [...acc, [id, alias]];
        }, []);
      case 'boolean':
        return artefact.VALUES[0].ARTEFACT_STRING_VALUE === 'true';
      case 'retro-date':
      case 'date':
        return artefact.VALUES[0].ARTEFACT_STRING_VALUE;
      case 'file_object_storage':
      case 'file_git':
      case 'file_nexus':
      case 'file':
      case 'file_link':
        return {
          type: 'value',
          content: {
            name: artefact.VALUES[0].ARTEFACT_ORIGINAL_VALUE || artefact.VALUES[0].ARTEFACT_STRING_VALUE,
            value: artefact.VALUES[0].ARTEFACT_STRING_VALUE,
          },
        };
      default:
        return (
          artefact.VALUES[0].ARTEFACT_VALUE_ID ||
          artefact.VALUES[0].ARTEFACT_ORIGINAL_VALUE ||
          artefact.VALUES[0].ARTEFACT_STRING_VALUE
        );
    }
  } else {
    const dataFormat = item.minDateOff ? 'YYYY-MM-DD' : 'DD.MM.YYYY HH:mm';

    switch (item.type) {
      case 'dropdown':
        if (item.is_class_flg) return [];
        return item.values.length > 0 ? item.values[0].value : '';
      case 'multi-dropdown':
      case 'model-alias':
        return [];
      case 'retro-date':
      case 'date':
        return moment().format(dataFormat).toString();
      case 'boolean':
        return false;
      default:
        return '';
    }
  }
};
