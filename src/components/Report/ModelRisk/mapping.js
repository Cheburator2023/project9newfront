import query from './query';

import t from '../../../utils/translator/translatorFunc';

const classificatorMapping = (artefact) => ({
  key: artefact.ARTEFACT_ID,
  tech: artefact.ARTEFACT_TECH_LABEL,
  label: artefact.ARTEFACT_DESC,
  helperText: artefact.ARTEFACT_LABEL,
  type: 'multi-dropdown-report',
  multi: true,
  values: artefact.VALUES.map((item) => ({
    label: item.ARTEFACT_VALUE,
    value: item.ARTEFACT_VALUE_ID,
    parent: item.ARTEFACT_PARENT_VALUE_ID,
  })),
});

const filledArtefactMapping = (field, data) => ({
  ...field,
  type: 'multi-dropdown',
  multi: true,
  searchFilter: true,
  values: data.values.map((v) => ({
    label: v,
    value: v,
  })),
});

const artefactValuesMapping = (field, data) => ({
  ...field,
  type: 'multi-dropdown',
  multi: true,
  values: data.values.map((v) => ({
    label: v.ARTEFACT_VALUE,
    value: v.ARTEFACT_VALUE,
  })),
});

const mapStatusField = (statuses) => ({
  key: 'status_filter',
  type: 'multi-dropdown',
  label: 'Выберите статус',
  helperText: 'Статус',
  multi: true,
  values: statuses.map((status) => ({
    label: t(`model.instance.${status}`),
    value: status,
  })),
});

const unfilledArtefacts = [
  {
    key: 444,
    label: 'Выберите признак смежности модели',
    helperText: 'Признак смежности модели',
  },
  {
    key: 472,
    label: 'Выберите ID модели',
    helperText: 'ID модели',
  },
];

const requestedArtefactValues = [
  {
    key: 507,
    label: 'Выберите результат валидации РС / Модели',
    helperText: 'Результат валидации РС / Модели',
  },
];

const fetchFilledArtefacts = async (artefactsIds, graphql) => {
  const filledArtefacts = [];

  for (const artefactId of artefactsIds) {
    const vars = { artefactId };
    const res = await graphql({ query: query.fill, vars });
    filledArtefacts.push({ artefactId, values: res.filledArtefact });
  }

  return filledArtefacts;
};

const fetchArtefactPossibleValues = async (artefactsIds, graphql) => {
  const possibleValues = [];

  for (const artefactId of artefactsIds) {
    const vars = { artefactId };
    const res = await graphql({ query: query.possibleValues, vars });
    possibleValues.push({ artefactId, values: res.possibleValues });
  }

  return possibleValues;
};

export default async (data, graphql) => {
  const { status, classificators } = data;

  const mappedClassificators = classificators.map(classificatorMapping);

  const artefactsValues = await fetchArtefactPossibleValues(
    requestedArtefactValues.map((v) => v.key),
    graphql,
  );
  const mappedArtefactValues = artefactsValues.map((a) => {
    const field = requestedArtefactValues.find((v) => v.key === a.artefactId);

    return artefactValuesMapping(field, a);
  });

  const filledArtefacts = await fetchFilledArtefacts(
    unfilledArtefacts.map((f) => f.key),
    graphql,
  );
  const mappedFilledArtefacts = filledArtefacts.map((a) => {
    const field = unfilledArtefacts.find((f) => f.key === a.artefactId);

    return filledArtefactMapping(field, a);
  });

  return [...mappedClassificators, ...mappedArtefactValues, ...mappedFilledArtefacts, mapStatusField(status)];
};

