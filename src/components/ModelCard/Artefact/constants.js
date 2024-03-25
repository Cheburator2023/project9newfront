import t from '../../../utils/translator/translatorFunc';

const headers = [
  { key: 'artefact_label', title: t('artefact.artefact_label') },
  { key: 'artefact_value', title: t('artefact.artefact_value') },
  { key: 'effective_from', title: t('artefact.effective_from') },
  { key: 'action', title: t('artefact.action'), disableSort: true },
];

const ACTION_TYPES = {
  LINK: 'link',
  EDIT: 'edit',
  FILE: 'file',
};

export { headers, ACTION_TYPES };
