export default (fields, values, files) =>
  Object.keys(values).reduce((prev, key) => {
    const artefact = fields.filter((f) => f.id === key)[0];
    const value = values[key];

    const isDropDownValue = artefact.type === 'dropdown';

    const isModelValue = artefact.type === 'type_model';

    const isArrayValue =
      ['multi-dropdown'].includes(artefact.type) ||
      (artefact.type === 'dropdown' && artefact.is_class_flg === 1) ||
      (artefact.type === 'dropdown' && Array.isArray(value));

    const isFileValue = ['file', 'file_link'].includes(artefact.type) && value?.type === 'file';

    const isFileStringValue = ['file', 'file_link'].includes(artefact.type) && ['value', 'link'].includes(value?.type);

    const isBooleanValue = artefact.type === 'boolean';

    switch (true) {
      case isArrayValue:
        prev.push(
          ...(value || []).map((v) => ({
            ARTEFACT_ID: artefact.key,
            ARTEFACT_TECH_LABEL: artefact.tech,
            ARTEFACT_VALUE_ID: v,
            ARTEFACT_STRING_VALUE: artefact.values.filter((val) => val.value === v)[0].label,
            ARTEFACT_ORIGINAL_VALUE: null,
          })),
        );
        break;
      case isDropDownValue:
        prev.push({
          ARTEFACT_ID: artefact.key,
          ARTEFACT_TECH_LABEL: artefact.tech,
          ARTEFACT_VALUE_ID: value,
          ARTEFACT_STRING_VALUE: artefact.values.filter((val) => val.value === value)[0].label,
          ARTEFACT_ORIGINAL_VALUE: null,
        });
        break;
      case isModelValue:
        prev.push(
          ...(Object.keys(value).length ? Object.keys(value) : ['']).map((v) => ({
            ARTEFACT_ID: artefact.key,
            ARTEFACT_TECH_LABEL: artefact.tech,
            ARTEFACT_STRING_VALUE: v,
            ARTEFACT_ORIGINAL_VALUE: null,
          })),
        );
        break;
      case isFileValue: {
        const file = files.filter((f) => f.key === artefact.id)[0];

        prev.push({
          ARTEFACT_ID: artefact.key,
          ARTEFACT_TECH_LABEL: artefact.tech,
          ARTEFACT_STRING_VALUE: file.path,
          ARTEFACT_ORIGINAL_VALUE: value.content.name,
        });
        break;
      }
      case isFileStringValue:
        console.log('save', value, 'form');
        prev.push({
          ARTEFACT_ID: artefact.key,
          ARTEFACT_TECH_LABEL: artefact.tech,
          ARTEFACT_STRING_VALUE: value.content.value ? value.content.value : value.content.name,
          ARTEFACT_ORIGINAL_VALUE: value.content.name,
        });
        break;
      case isBooleanValue:
        prev.push({
          ARTEFACT_ID: artefact.key,
          ARTEFACT_TECH_LABEL: artefact.tech,
          ARTEFACT_STRING_VALUE: value.toString(),
          ARTEFACT_ORIGINAL_VALUE: null,
        });
        break;
      default:
        prev.push({
          ARTEFACT_ID: artefact.key,
          ARTEFACT_TECH_LABEL: artefact.tech,
          ARTEFACT_STRING_VALUE: value ? value.toString() : null,
          ARTEFACT_ORIGINAL_VALUE: null,
        });
        break;
    }

    return prev;
  }, []);
