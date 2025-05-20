export const CALIBRATION_ARTEFACT_VALUE_ID = 143

export const SELECT_TYPES = ['input-search-dropdown', 'dropdown', 'multi-dropdown']

export const schema = [
  {
    id: 'MODEL_NAME',
    type: 'text',
    label: 'Название Модели / Алгоритма',
    require: true,
    helperText: 'Введите название Модели / Алгоритма',
    hint: 'Краткое название Модели / Алгоритма, позволяющее однозначно идентифицировать модель. Важно! Значение входит в первичный ключ карточки модели и не может быть изменено на следующих шагах.',
  },
  {
    id: 'MODEL_DESC',
    type: 'text',
    require: true,
    label: 'Описание Модели',
    helperText: 'Введите описание Модели',
    hint: '\n            Описание задачи на построение модели в свободной форме. Соответствует пункту «Постановка задачи и цель моделирования» из Заявки на разработку модели.\n            <br /><br />\n            <b>Важно!</b> Значение входит в первичный ключ карточки модели и не может быть изменено на следующих шагах.\n        ',
    value: '',
  },
  {
    id: 'artefact-69',
    require: true,
    key: 69,
    tech: 'developing_model_reason',
    label: 'Причина разработки модели',
    helperText: 'Основание для разработки модели',
    multi: false,
    type: 'dropdown',
    is_class_flg: 1,
    hint: 'Выбирается одно из значений списка, соответствующее основанию для разработки модели из «Заявки на разработку модели».',
  },
  {
    id: 'MIPM',
    key: 'mipm',
    type: 'user',
    context: ['mipm'],
    require: false,
    label: 'Бизнес партнер',
    helperText: 'Бизнес партнер',
    hint: 'Выбирается ФИО Бизнес-партнера, отвечающего за разработку модели.',
  },
  {
    id: 'PARENT_MODEL_ID',
    type: 'input-search-dropdown',
    label: 'Модель родитель',
    helperText: 'Выбрать модель родитель',
    hint: 'При необходимости выбирается родительская модель для новой (дочерней) модели. На следующем шаге «Заполнение информации в карточке модели» форма уже будет предзаполнена значениями из карточки новой модели или из карточки родительской модели (приоритет у значений из дочерней карточки).',
    dependsOn: 'artefact-69',
    resolveRequireStatus: (artefactValueId) => artefactValueId === CALIBRATION_ARTEFACT_VALUE_ID,
    resolveOptions: ({ artefactValueId, models }) =>
      models.reduce((acc, model) => {
        const newOption = {
          label: `${model.MODEL_ALIAS} - ${model.MODEL_NAME}`,
          value: model.MODEL_ID,
        }

        if (artefactValueId === CALIBRATION_ARTEFACT_VALUE_ID && !model.CALIBRATION_MODEL) {
          acc.push(newOption)
        } else if (artefactValueId !== CALIBRATION_ARTEFACT_VALUE_ID) {
          acc.push(newOption)
        }

        return acc
      }, []),
  },
  {
    id: 'business_customer',
    key: 56,
    type: 'dbuser',
    context: ['business_customer'],
    require: false,
    label: 'Владелец Модели / Алгоритма',
    helperText: 'Заполнить контактную информацию',
    hint: 'ФИО Владельца Модели / алгоритма. Значения, введенные ранее, подтягиваются автоматически.',
  },
  {
    id: 'artefact-6',
    require: true,
    key: 6,
    tech: 'business_customer_departament',
    label: 'Выбрать Подразделение бизнес-заказчика / Вадельца модели',
    helperText: 'Подразделение бизнес-заказчика / Вадельца модели',
    multi: true,
    type: 'multi-dropdown',
    is_class_flg: 1,
    hint: 'Выбирается одно из значений списка. Соответствует пункту «Подразделение-инициатор/заказчик модели» Заявки на разработку модели. <br />  <b>Важно!</b> Значение входит в первичный ключ карточки модели и не может быть изменено на следующих шагах.',
  },
  {
    id: 'artefact-7',
    require: true,
    key: 7,
    tech: 'Departament',
    label: 'Выберите стрим-исполнитель',
    helperText: 'Стрим-исполнитель',
    multi: false,
    type: 'multi-dropdown',
    is_class_flg: 1,
    hint: 'Выбирается управление DS, отвечающее за разработку модели.',
  },
  {
    id: 'artefact-57',
    require: false,
    key: 57,
    tech: 'product_name',
    label: 'Выберите продукт и область применения модели',
    helperText: 'Продукт и область применения модели',
    multi: true,
    type: 'dropdown',
    is_class_flg: 1,
    hint: 'Выбирается значение из выпадающего списка. Соответствует пункту «Продукт» из «Заявки на разработку модели».',
  },
  {
    id: 'artefact-73',
    require: false,
    key: 73,
    tech: 'group_company',
    label: 'Укажите компанию группы',
    helperText: 'Компания группы',
    multi: true,
    type: 'dropdown',
    is_class_flg: 1,
    hint: 'Выбирается значения ЮЛ группы ВТБ.',
  },
  {
    id: 'artefact-781',
    require: true,
    key: 781,
    tech: 'model_algorithm',
    label: 'Выберите тип алгоритма',
    helperText: 'Тип алгоритма',
    multi: false,
    type: 'dropdown',
    is_class_flg: 1,
    hint: 'Выбирается значение из списка, в зависимости от алгоритма модели.',
  },
]
