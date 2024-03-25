export default (data) => [
  ...data.map((item) => ({
    id: item.ARTEFACT_TECH_LABEL,
    type: item.ARTEFACT_TYPE_DESC,
    values: item.VALUES.map((value) => ({
      value: value.ARTEFACT_VALUE_ID,
      label: value.ARTEFACT_VALUE,
    })),
    label: item.ARTEFACT_LABEL,
    helperText: item.ARTEFACT_DESC,
    require: !!item.IS_REQUIRED_FLG,
    hint: item.ARTEFACT_HINT,
    page: 'Атрибуты шкалы',
    dateFormat: 'YYYY-MM-DD',
    minDateOff: true,
  })),
];
