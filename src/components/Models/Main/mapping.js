import t from '../../../utils/translator/translatorFunc';

export const headers = [
  {
    key: 'model_alias',
    title: t('model.model_alias'),
  },
  {
    key: 'model_name',
    title: t('model.model_name'),
  },
  {
    key: 'model_desc',
    title: t('model.model_desc'),
  },
  {
    key: 'business_status',
    title: t('model.business_status'),
  },
  {
    key: 'automl_flg',
    title: t('model.automl_flg'),
  },
  {
    key: 'create_date',
    title: t('model.create_date'),
  },
];

export const classificatorMapping = (artefact) => ({
  id: `artefact-${artefact.ARTEFACT_ID}`,
  require: artefact.IS_REQUIRED_FLG,
  key: artefact.ARTEFACT_ID,
  tech: artefact.ARTEFACT_TECH_LABEL,
  label: artefact.ARTEFACT_DESC,
  helperText: artefact.ARTEFACT_LABEL,
  type: artefact.ARTEFACT_TYPE_DESC,
  is_class_flg: artefact.IS_CLASS_FLG,
  values: artefact.VALUES.map((item) => ({
    label: item.ARTEFACT_VALUE,
    value: item.ARTEFACT_VALUE_ID,
    parent: item.ARTEFACT_PARENT_VALUE_ID,
  })),
});
