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

const getActionType = ({ ARTEFACT_TYPE_DESC, IS_EDIT_FLG }, values) => {
  const dbArtefactValue = getDbArtefactValue(values);
  const artefactValue = getArtefactValue(values);

  if (
    (ARTEFACT_TYPE_DESC.split('file').length > 1 && ARTEFACT_TYPE_DESC !== 'file_link') ||
    (ARTEFACT_TYPE_DESC === 'file_link' && dbArtefactValue !== artefactValue)
  ) {
    return ACTION_TYPES.FILE;
  }

  if (ARTEFACT_TYPE_DESC === 'link' || (ARTEFACT_TYPE_DESC === 'file_link' && dbArtefactValue === artefactValue)) {
    return ACTION_TYPES.LINK;
  }

  if (
    (
      ARTEFACT_TYPE_DESC === 'text' ||
      ARTEFACT_TYPE_DESC === 'dropdown' ||
      ARTEFACT_TYPE_DESC === 'multi-dropdown' ||
      ARTEFACT_TYPE_DESC === 'retro-date' ||
      ARTEFACT_TYPE_DESC === 'rfd'
    ) &&
    IS_EDIT_FLG === '1'
  ) {
    return ACTION_TYPES.EDIT;
  }
};

export { filterByBusinessGroupLabel, getDbArtefactValue, getArtefactValue, getActionType, ACTION_TYPES };

