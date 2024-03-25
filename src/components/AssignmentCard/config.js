import t from '../../utils/translator/translatorFunc';

export const headers = [
  {
    key: 'artefact_label',
    title: t('assignment.artefact_label'),
  },
  {
    key: 'artefact_value',
    title: t('assignment.artefact_value'),
  },
];

export const assignmentFields = [
  'assignment_status',
  'create_date',
  'effective_from',
  'assignment_initial_end_date',
  'assignment_actual_end_date',
].map((item) => item.toUpperCase());

export const artefactFields = [
  'assignment_text',
  'assignment_department',
  'assignment_contractor',
  'assignment_status_reason_text',
  'assignment_status_reason_file',
  'assignment_model',
  'assignment_model_risk',
  'assignment_risk_type',
  'assignment_number',
  'assignment_protocol_details',
  'assignment_uo_name',
  'assignment_uo_question',
  'assignment_complete_comment',
  'assignment_complete_report',
  'assignment_complete_link',
  'assignment_reopen_comment',
].map((item) => item.toLowerCase());

export const statusChangerItems = [
  {
    newStatus: 'Отменено',
    onAction: 'openCancel',
  },
  {
    newStatus: 'Выполнено',
    onAction: 'openApprove',
  },
];

export const fieldsFilterItems = [
  {
    status: 'выполнено',
    filter: ['assignment_reopen_comment'],
  },
  {
    status: 'открыто',
    filter: ['assignment_complete_comment', 'assignment_complete_report', 'assignment_complete_link'],
  },
  {
    archived: true,
    filter: ['assignment_status'],
  },
];

export const buttons = [
  {
    label: 'Вернуть на доработку',
    action: 'openRevision',
    color: '#ED1C24',
    allowStat: ['на согласовании'],
    allowUsr: ['validator_lead', 'validator'],
  },
  {
    label: 'Согласовать',
    action: 'openApprove',
    color: '#81c784',
    allowStat: ['на согласовании'],
    allowUsr: ['validator_lead', 'validator'],
  },
  {
    label: 'Отменить',
    action: 'openCancel',
    color: '#ED1C24',
    allowStat: ['открыто', 'выполнено частично'],
    allowUsr: ['validator_lead', 'validator'],
  },
  {
    label: 'Выполнить',
    action: 'openExecute',
    color: '#81C784',
    allowStat: ['открыто', 'выполнено частично'],
  },
  {
    label: 'Скорректировать',
    action: 'openEdit',
    color: '#0A2896',
    allowStat: ['открыто', 'выполнено частично'],
    allowUsr: ['validator_lead', 'validator'],
  },
  {
    label: 'Просмотреть историю',
    action: 'openHistory',
    color: '#F44336',
  },
  {
    label: 'Просмотреть историю',
    action: 'openHistory',
    color: '#F44336',
    archived: true,
  },
];
