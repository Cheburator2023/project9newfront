import t from '../../utils/translator/translatorFunc';

export const headers = [
  {
    key: 'effective_from',
    title: t('coefficient_m.effective_from'),
  },
  {
    key: 'value',
    title: t('coefficient_m.value'),
  },
  {
    key: 'author',
    title: t('coefficient_m.author'),
  },
];

export const editBtnConfig = {
  allow: ['validator', 'validator_lead'],
};
