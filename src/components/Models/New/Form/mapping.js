export const classificatroMapping = (artefact) => ({
  id: `artefact-${artefact.ARTEFACT_ID}`,
  require: artefact.IS_REQUIRED_FLG || [6, 7].includes(artefact.ARTEFACT_ID),
  key: artefact.ARTEFACT_ID,
  tech: artefact.ARTEFACT_TECH_LABEL,
  label: artefact.ARTEFACT_DESC,
  helperText: artefact.ARTEFACT_LABEL,
  multi: artefact.IS_MULTI_FILL_FLG === 1,
  type: artefact.ARTEFACT_TYPE_DESC,
  is_class_flg: artefact.IS_CLASS_FLG,
  hint: artefact.ARTEFACT_HINT,
  values: artefact.VALUES.map((item) => ({
    label: item.ARTEFACT_VALUE,
    value: item.ARTEFACT_VALUE_ID,
    parent: item.ARTEFACT_PARENT_VALUE_ID,
  })),
});

export const fields = [
  {
    id: 'MODEL_NAME',
    type: 'text',
    label: 'Название Модели / Алгоритма',
    require: true,
    helperText: 'Введите название Модели / Алгоритма',
    // eslint-disable-next-line no-dupe-keys
    require: true,
    hint: `
            Краткое название Модели / Алгоритма, позволяющее однозначно идентифицировать модель. <br /><br />
            <b>Важно!</b> Значение входит в первичный ключ карточки модели и не может быть изменено на следующих шагах.
        `,
  },
  {
    id: 'MODEL_DESC',
    type: 'text',
    require: true,
    label: 'Описание Модели',
    helperText: 'Введите описание Модели',
    // eslint-disable-next-line no-dupe-keys
    require: true,
    hint: `
            Описание задачи на построение модели в свободной форме. Соответствует пункту «Постановка задачи и цель моделирования» из Заявки на разработку модели.
            <br /><br />
            <b>Важно!</b> Значение входит в первичный ключ карточки модели и не может быть изменено на следующих шагах.
        `,
  },
];

export const businessCustomerField = {
  id: 'business_customer',
  key: 56,
  type: 'dbuser',
  context: ['business_customer'],
  require: false,
  label: 'Владелец Модели / Алгоритма',
  helperText: 'Заполнить контактную информацию',
  hint: `ФИО Владельца Модели / алгоритма. Значения, введенные ранее, подтягиваются автоматически.`,
};

export const mipmField = {
  id: 'MIPM',
  key: 'mipm',
  type: 'user',
  context: ['mipm'],
  require: true,
  label: 'Бизнес партнер',
  helperText: 'Бизнес партнер',
  hint: 'Выбирается ФИО Бизнес-партнера, отвечающего за разработку модели.',
};

export const parentModel = (data) => ({
  id: 'PARENT_MODEL_ID',
  type: 'dropdown',
  label: 'Модель родитель',
  helperText: 'Выбрать модель родитель',
  values: data.map((item) => ({
    label: `${item.MODEL_ALIAS} - ${item.MODEL_NAME}`,
    value: item.MODEL_ID,
  })),
  hint: 'При необходимости выбирается родительская модель для новой (дочерней) модели. На следующем шаге «Заполнение информации в карточке модели» форма уже будет предзаполнена значениями из карточки новой модели или из карточки родительской модели (приоритет у значений из дочерней карточки).',
});

export const mipmMapping = (v) => ({
  ARTEFACT_ID: 83,
  ARTEFACT_TECH_LABEL: 'mipm',
  ARTEFACT_STRING_VALUE: v,
  ARTEFACT_VALUE_ID: null,
});

