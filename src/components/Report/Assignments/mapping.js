import query from './query';

const artefactMapping = (artefact) => ({
  key: artefact.ARTEFACT_ID,
  tech: artefact.ARTEFACT_TECH_LABEL,
  label: artefact.ARTEFACT_DESC,
  helperText: artefact.ARTEFACT_LABEL,
  type: 'multi-dropdown',
  multi: true,
  values: artefact.VALUES.map((item) => ({
    label: item.ARTEFACT_VALUE,
    value: item.ARTEFACT_VALUE,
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

export default async (data, graphql) => {
  const mappedArtefacts = data.inputArtefacts
    .filter((a) =>
      ['assignment_model_risk', 'assignment_risk_type', 'assignment_department'].includes(a.ARTEFACT_TECH_LABEL),
    )
    .map(artefactMapping);

  const filledArtefacts = await fetchFilledArtefacts(
    fields.map((f) => f.key),
    graphql,
  );

  const mappedFilledArtefacts = filledArtefacts.map((a) => {
    const field = fields.find((f) => f.key === a.artefactId);

    return filledArtefactMapping(field, a);
  });

  return [...mappedArtefacts, modelField, ...mappedFilledArtefacts, mapStatusField()];
};

export const fetchFilledArtefacts = async (artefactsIds, graphql) => {
  const filledArtefacts = [];

  for (const artefactId of artefactsIds) {
    const vars = { artefactId };
    const res = await graphql({ query: query.fill, vars });
    filledArtefacts.push({ artefactId, values: res.filledArtefact });
  }

  return filledArtefacts;
};

const mapStatusField = () => {
  const values = ['Открыто', 'Отменено', 'На согласовании', 'Выполнено', 'Выполнено частично'];

  return {
    key: 'status',
    type: 'multi-dropdown',
    label: 'Выберите статус',
    helperText: 'Статус',
    multi: true,
    values: values.map((v) => ({
      label: v,
      value: v,
    })),
  };
};

const modelField = {
  key: 'model',
  type: 'model-list',
  label: 'Выберите из списка модели',
  helperText: 'Модель',
  multi: true,
};

const fields = [
  {
    key: 676,
    label: 'Выберите реквизиты протокола',
    helperText: 'Реквизиты протокола',
  },
  {
    key: 677,
    label: 'Выберите наименование УО',
    helperText: 'Наименование УО',
  },
  {
    key: 678,
    label: 'Выберите название вопроса на УО',
    helperText: 'Название вопроса на УО',
  },
  {
    key: 687,
    label: 'Выберите исполнителя',
    helperText: 'Исполнитель',
  },
];
