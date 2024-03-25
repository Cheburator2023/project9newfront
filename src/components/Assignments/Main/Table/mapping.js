import moment from 'moment';

import {
  assignmentStatusTransform,
  filters,
  getAssignmentActualEndDateEvent,
  getAssignmentInitialEndDateEvent,
  headers,
} from './config';

const artefactMapping = (artefact) => ({
  id: `artefact-${artefact.ARTEFACT_ID}`,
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

const modelFilter = (artefact, modelsData) => ({
  id: `artefact-${artefact.ARTEFACT_ID}`,
  key: artefact.ARTEFACT_ID,
  tech: artefact.ARTEFACT_TECH_LABEL,
  label: artefact.ARTEFACT_DESC,
  helperText: artefact.ARTEFACT_LABEL,
  type: 'multi-dropdown',
  multi: true,
  searchFilter: true,
  values: modelsData.map(({ label, value }) => ({
    label,
    value,
  })),
});

const contractorFilter = (artefact, contractorData) => ({
  id: `artefact-${artefact.ARTEFACT_ID}`,
  key: artefact.ARTEFACT_ID,
  tech: artefact.ARTEFACT_TECH_LABEL,
  label: artefact.ARTEFACT_DESC,
  helperText: artefact.ARTEFACT_LABEL,
  type: 'multi-dropdown',
  multi: true,
  searchFilter: true,
  values: contractorData.map(({ label, value }) => ({
    label,
    value,
  })),
});

export const mapFilterArtefacts = ({ rootAssignments, inputArtefacts }) => {
  const filterArtefacts = [];

  const contractorArtefact = inputArtefacts.find((a) => a.ARTEFACT_TECH_LABEL === 'assignment_contractor');
  if (contractorArtefact)
    filterArtefacts.push(contractorFilter(contractorArtefact, collectData(rootAssignments, collectContractorData)));

  filterArtefacts.push(
    ...filters.reduce((acc, filter) => {
      const filterArtefact = inputArtefacts.find((a) => a.ARTEFACT_TECH_LABEL === filter);

      if (!filterArtefact) return acc;

      return [...acc, artefactMapping(filterArtefact)];
    }, []),
  );

  const modelArtefact = inputArtefacts.find((a) => a.ARTEFACT_TECH_LABEL === 'assignment_model');
  if (modelArtefact) filterArtefacts.push(modelFilter(modelArtefact, collectData(rootAssignments, collectModelData)));

  return filterArtefacts;
};

export const mapFields = (rootAssignment) => {
  rootAssignment.ASSIGNMENTS.sort(
    (a, b) => moment(b.EFFECTIVE_TO, 'DD.MM.YYYY HH:mm') - moment(a.EFFECTIVE_TO, 'DD.MM.YYYY HH:mm'),
  );

  return headers.reduce((acc, { key }) => {
    const upperKey = key.toUpperCase();

    switch (key) {
      case 'assignment_status': {
        acc[upperKey] = assignmentStatusTransform(acc, acc.ASSIGNMENTS[0]);
        return acc;
      }
      case 'assignment_initial_end_date': {
        acc[upperKey] = getAssignmentInitialEndDateEvent(acc);
        return acc;
      }
      case 'assignment_actual_end_date': {
        acc[upperKey] = getAssignmentActualEndDateEvent(acc, acc.ASSIGNMENTS[0]);
        return acc;
      }
      case 'assignment_model': {
        acc[upperKey] = rootAssignment.MODELS.map((m) => `${m.MODEL_ALIAS} - ${m.MODEL_NAME}`).join('::');

        return acc;
      }
      default: {
        // eslint-disable-next-line no-prototype-builtins
        if (rootAssignment.hasOwnProperty(upperKey)) return acc;

        const artefactVal = rootAssignment.ASSIGNMENTS[0].ARTEFACTS.find(
          (a) => a.ARTEFACT_TECH_LABEL.toUpperCase() === upperKey,
        )?.VALUES;

        if (artefactVal)
          acc[upperKey] = artefactVal
            .map((v) => v.ARTEFACT_ORIGINAL_VALUE || v.ARTEFACT_STRING_VALUE || 'False')
            .join('::');

        return acc;
      }
    }
  }, rootAssignment);
};

const collectData = (rootAssignments, collectFn) =>
  rootAssignments
    .map(collectFn)
    .flat(Infinity)
    .reduce((acc, data) => (acc.some((item) => item.value === data.value) ? acc : [...acc, data]), []);

const collectModelData = (rootAssignment) =>
  rootAssignment.MODELS.map((m) => ({
    label: `${m.MODEL_ALIAS} - ${m.MODEL_NAME}`,
    value: m.MODEL_ALIAS,
  }));

const collectContractorData = (rootAssignment) =>
  [...rootAssignment.ASSIGNMENTS]
    .sort((a, b) => moment(b.EFFECTIVE_TO, 'DD.MM.YYYY HH:mm') - moment(a.EFFECTIVE_TO, 'DD.MM.YYYY HH:mm'))[0]
    .ARTEFACTS.filter((a) => a.ARTEFACT_TECH_LABEL === 'assignment_contractor')
    .map((a) =>
      a.VALUES.map((v) => ({
        label: v.ARTEFACT_STRING_VALUE,
        value: v.ARTEFACT_STRING_VALUE,
      })),
    );
