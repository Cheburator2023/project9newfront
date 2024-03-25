export const formFields = [
  {
    id: 'COMMENT',
    type: 'text',
    label: 'Комментарий',
    helperText: 'Введите комментарий',
    require: true,
    hint: ` `,
  },
  {
    id: 'REPORT',
    type: 'file',
    label: 'Отчет о выполнении поручения',
    // helperText: 'Введите описание модели',
    require: false,
    hint: ` `,
  },
  {
    id: 'DOCUMENTS',
    type: 'link',
    label: 'Ссылка на документы',
    // helperText: 'Введите описание модели',
    require: false,
    hint: ` `,
    pattern: /^([a-zA-Z]:)?(\\[^<>:"/\\|?*]+)+\\?$/gi,
  },
];
