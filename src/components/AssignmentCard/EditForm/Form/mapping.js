import { fields } from './config';

import { fieldMapping } from '../../helpers/formMapping';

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
