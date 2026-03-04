import { ACTION_TYPES } from './constants';

const filterByBusinessGroupLabel = (businessGroupLabel, filters) => {
  if (!filters.length) {
    return true;
  }

  if (filters.includes('Файлы') && filters.length === 1) {
    return true;
  }

  return filters.includes(businessGroupLabel);
};

const getDbArtefactValue = (values) =>
  values
    .map(({ ARTEFACT_VALUE, ARTEFACT_STRING_VALUE }) => ARTEFACT_VALUE || ARTEFACT_STRING_VALUE || 'False')
    .join('::');

const getArtefactValue = (values) =>
  values
    .map(
      ({ ARTEFACT_VALUE, ARTEFACT_ORIGINAL_VALUE, ARTEFACT_STRING_VALUE }) =>
        ARTEFACT_VALUE || ARTEFACT_ORIGINAL_VALUE || ARTEFACT_STRING_VALUE || 'False',
    )
    .join('::');

const getActionTypes = ({ ARTEFACT_TYPE_DESC, IS_EDIT_FLG }, values) => {
  const dbArtefactValue = getDbArtefactValue(values);
  const artefactValue = getArtefactValue(values);

  const actions = [];

  if (
    (ARTEFACT_TYPE_DESC.includes('file') && ARTEFACT_TYPE_DESC !== 'file_link') ||
    (ARTEFACT_TYPE_DESC === 'file_link' && dbArtefactValue !== artefactValue)
  ) {
    actions.push(ACTION_TYPES.FILE);
  }

  if (
    ARTEFACT_TYPE_DESC === 'link' ||
    (ARTEFACT_TYPE_DESC === 'file_link' && dbArtefactValue === artefactValue)
  ) {
    actions.push(ACTION_TYPES.LINK);
  }

  if (
    (
      ARTEFACT_TYPE_DESC === 'text' ||
      ARTEFACT_TYPE_DESC === 'dropdown' ||
      ARTEFACT_TYPE_DESC === 'multi-dropdown' ||
      ARTEFACT_TYPE_DESC === 'retro-date' ||
      ARTEFACT_TYPE_DESC === 'rfd' ||
      ARTEFACT_TYPE_DESC === 'file_object_storage' ||
      ARTEFACT_TYPE_DESC === 'link' ||
      ARTEFACT_TYPE_DESC === 'user'
    ) &&
    IS_EDIT_FLG === '1'
  ) {
    actions.push(ACTION_TYPES.EDIT);
  }

  return actions;
};

export {
  filterByBusinessGroupLabel,
  getDbArtefactValue,
  getArtefactValue,
  getActionTypes,
  ACTION_TYPES
};

