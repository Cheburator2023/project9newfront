// Form field configurations
export const STATIC_FIELDS = [
  {
    id: 'MODEL_NAME',
    type: 'text',
    label: 'Название Модели / Алгоритма',
    require: true,
    helperText: 'Введите название Модели / Алгоритма',
    hint: `
      Краткое название Модели / Алгоритма, позволяющее однозначно идентифицировать модель. <br /><br />
      <b>Важно!</b> Значение входит в первичный ключ карточки модели и не может быть изменено на следующих шагах.
    `,
    order: 1, // Position in the form
  },
  {
    id: 'MODEL_DESC',
    type: 'text',
    require: true,
    label: 'Описание Модели',
    helperText: 'Введите описание Модели',
    hint: `
      Описание задачи на построение модели в свободной форме. Соответствует пункту «Постановка задачи и цель моделирования» из Заявки на разработку модели.
      <br /><br />
      <b>Важно!</b> Значение входит в первичный ключ карточки модели и не может быть изменено на следующих шагах.
    `,
    order: 2, // Position in the form
  },
];

// Static artifact definitions (fields that behave like artifacts but are always present)
export const STATIC_ARTIFACTS = [
  {
    ARTEFACT_ID: 803,
    ARTEFACT_TECH_LABEL: 'rfd',
    ARTEFACT_DESC: 'RFD',
    ARTEFACT_LABEL: 'Укажите RFD',
    ARTEFACT_HINT: 'Указывается ключ из Сфера.Задачи/Jira в формате код проектной области – номер. Например: RFD-2061',
    ARTEFACT_TYPE_DESC: 'rfd',
    IS_REQUIRED_FLG: true,
    IS_MULTI_FILL_FLG: 0,
    IS_CLASS_FLG: 0,
    VALUES: [], // Empty array since it's a user input field
    order: 3, // Position in the form
  },
];

export const BUSINESS_CUSTOMER_FIELD = {
  id: 'business_customer',
  key: 56,
  type: 'dbuser',
  context: ['business_customer'],
  require: true,
  label: 'Владелец Модели / Алгоритма',
  helperText: 'Заполнить контактную информацию',
  hint: `ФИО Владельца Модели / алгоритма. Значения, введенные ранее, подтягиваются автоматически.`,
  order: 10, // Position in the form
};

export const MIPM_FIELD = {
  id: 'MIPM',
  key: 'mipm',
  type: 'user',
  context: ['mipm'],
  require: false,
  label: 'Бизнес партнер',
  helperText: 'Бизнес партнер',
  hint: 'Выбирается ФИО Бизнес-партнера, отвечающего за разработку модели.',
  order: 5, // Position in the form
};

// Field validation rules
export const FIELD_VALIDATION_RULES = {
  SINGLE_SELECTION: [7, 781, 918], // Fields that require exactly one selection
  MULTI_SELECTION: [6], // Fields that require at least one selection
};

// User group permissions
export const USER_GROUPS = {
  DS: 'ds',
  MIPM: 'mipm',
};

// Field ordering configuration
export const FIELD_ORDER = {
  // Static fields (always first)
  MODEL_NAME: 1,
  MODEL_DESC: 2,
  RFD: 3,

  // Conditional fields (based on user permissions)
  MIPM: 5,

  // Dynamic fields (from data)
  PARENT_MODEL_ID: 8,

  // Business fields
  BUSINESS_CUSTOMER: 10,

  // Classificator fields (dynamic, will be positioned after static fields)
  CLASSIFICATOR_START: 20, // Base order for classificators
  CLASSIFICATOR_END: 100,   // End range for classificators
};

export const CLASSIFICATOR_FIELDS_ORDER = [
  {
    ARTEFACT_ID: 6,
    ARTEFACT_TECH_LABEL: 'business_customer_departament',
    order: FIELD_ORDER.CLASSIFICATOR_START,
  },
  {
    ARTEFACT_ID: 7,
    ARTEFACT_TECH_LABEL: 'Departament',
    order: FIELD_ORDER.CLASSIFICATOR_START + 1,
  },
  {
    ARTEFACT_ID: 918,
    ARTEFACT_TECH_LABEL: 'dev_team',
    order: FIELD_ORDER.CLASSIFICATOR_START + 2,
  }
]

// Field factory functions
export const createParentModelField = (cards) => ({
  id: 'PARENT_MODEL_ID',
  type: 'input-search-dropdown',
  label: 'Модель родитель',
  helperText: 'Выбрать модель родитель',
  values: cards?.map((item) => ({
    label: `${item.MODEL_ALIAS} - ${item.MODEL_NAME}`,
    value: item.MODEL_ID,
  })) || [],
  hint: 'При необходимости выбирается родительская модель для новой (дочерней) модели. На следующем шаге «Заполнение информации в карточке модели» форма уже будет предзаполнена значениями из карточки новой модели или из карточки родительской модели (приоритет у значений из дочерней карточки).',
  order: FIELD_ORDER.PARENT_MODEL_ID,
});

export const createClassificatorField = (artefact, index = 0) => ({
  id: `artefact-${artefact.ARTEFACT_ID}`,
  require: artefact.IS_REQUIRED_FLG || FIELD_VALIDATION_RULES.SINGLE_SELECTION.includes(artefact.ARTEFACT_ID) || FIELD_VALIDATION_RULES.MULTI_SELECTION.includes(artefact.ARTEFACT_ID),
  key: artefact.ARTEFACT_ID,
  tech: artefact.ARTEFACT_TECH_LABEL,
  label: artefact.ARTEFACT_DESC,
  helperText: artefact.ARTEFACT_LABEL,
  multi: artefact.IS_MULTI_FILL_FLG === 1,
  type: artefact.ARTEFACT_TYPE_DESC,
  is_class_flg: artefact.IS_CLASS_FLG,
  hint: artefact.ARTEFACT_HINT,
  values: artefact.VALUES?.map((item) => ({
    label: item.ARTEFACT_VALUE,
    value: item.ARTEFACT_VALUE_ID,
    parent: item.ARTEFACT_PARENT_VALUE_ID,
  })) || [],
  order: artefact.order || FIELD_ORDER.CLASSIFICATOR_START + index, // Use custom order or default
});

// Helper function to insert field at specific position
export const insertFieldAtPosition = (fields, newField, position) => {
  const sortedFields = [...fields].sort((a, b) => (a.order || 999) - (b.order || 999));

  // Find insertion point
  const insertIndex = sortedFields.findIndex(field => (field.order || 999) > position);

  if (insertIndex === -1) {
    // Insert at the end
    sortedFields.push(newField);
  } else {
    // Insert at specific position
    sortedFields.splice(insertIndex, 0, newField);
  }

  return sortedFields;
};

// Helper function to add field after specific field
export const addFieldAfter = (fields, newField, afterFieldId) => {
  const sortedFields = [...fields].sort((a, b) => (a.order || 999) - (b.order || 999));
  const afterFieldIndex = sortedFields.findIndex(field => field.id === afterFieldId);

  if (afterFieldIndex === -1) {
    // Field not found, add at the end
    sortedFields.push(newField);
  } else {
    const afterField = sortedFields[afterFieldIndex];
    newField.order = afterField.order + 1;
    sortedFields.splice(afterFieldIndex + 1, 0, newField);
  }

  return sortedFields;
};
