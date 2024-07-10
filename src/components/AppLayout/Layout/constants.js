export const drawerWidth = 250;
export const mainWdith = 300;

export const getPrimaryMenuItems = (KABVAL_URL) => [
  {
    name: 'menu.home',
    to: '/home',
  },
  {
    name: 'menu.task',
    to: '/task',
    disable: ['auditor', 'auditor_lead'],
  },
  {
    name: 'menu.model',
    to: '/model',
  },
  {
    name: 'menu.registry',
    to: '/registry',
  },
  {
    name: 'menu.report',
    to: '/report',
    disable: ['auditor', 'auditor_lead'],
  },
  {
    name: 'menu.scale',
    to: '/scale',
    filter: true,
    allow: [
      'ds',
      'ds_lead',
      'validator',
      'validator_lead',
      'admin',
      'admin_it',
      'data_expert',
      'data_expert_lead',
      'release_manager',
      'modelops_lead',
      'modelops',
    ],
  },
  {
    name: 'menu.kab_val',
    component: 'a',
    to: KABVAL_URL,
    filter: true,
    allow: ['validator', 'validator_lead'],
  },
  {
    name: 'menu.assignment',
    to: '/assignment',
  },
  {
    name: 'menu.coefficient_m',
    to: '/coefficient_m',
  },
];

export const secondaryMenuItems = [
  {
    name: 'menu.account',
    to: '/account',
  },
  {
    name: 'menu.admin',
    to: '/admin',
    filter: true,
    allow: ['admin', 'admin_it'],
    disable: ['auditor', 'auditor_lead'],
  },
  {
    name: 'menu.settings',
    to: '/settings',
    filter: true,
    allow: ['auditor', 'auditor_lead'],
  },
];

export const taskMenu = [
  {
    name: 'task.menu.all',
    to: '/task/all',
  },
  {
    name: 'task.menu.my',
    to: '/task/my',
  },
  {
    name: 'task.menu.control',
    to: '/task/control',
    filter: true,
    allow: [
      'ds_lead',
      'de_lead',
      'validator_lead',
      'modelops_lead',
      'validator_lead',
      'admin_it_lead',
      'auditor_lead',
      'data_expert_lead',
    ],
  },
];

export const modelMenu = [
  {
    name: 'model.menu.active',
    to: '/model/active',
  },
  {
    name: 'model.menu.history',
    to: '/model/history',
  },
  {
    name: 'model.menu.new',
    to: '/model/new',
    filter: true,
    allow: ['ds_lead', 'mipm', 'ds'],
    disable: ['auditor', 'auditor_lead'],
  },
];

export const scaleMenu = [
  {
    name: 'scale.menu.active',
    to: '/scale',
    filter: true,
    allow: [
      'ds',
      'ds_lead',
      'validator',
      'validator_lead',
      'admin',
      'admin_it',
      'data_expert',
      'data_expert_lead',
      'release_manager',
      'modelops_lead',
      'modelops',
    ],
  },
  {
    name: 'scale.menu.archived',
    to: '/scale/archived',
    filter: true,
    allow: [
      'ds',
      'ds_lead',
      'validator',
      'validator_lead',
      'admin',
      'admin_it',
      'data_expert',
      'data_expert_lead',
      'release_manager',
      'modelops_lead',
      'modelops',
    ],
  },
  {
    name: 'scale.menu.new',
    to: '/scale/new',
    filter: true,
    allow: [
      'ds',
      'ds_lead',
      'validator',
      'validator_lead',
      'admin',
      'admin_it',
      'data_expert',
      'data_expert_lead',
      'release_manager',
      'modelops_lead',
      'modelops',
    ],
  },
];

export const modelMenuElement = (id, version) => [
  {
    name: 'model.menu.main',
    to: `/model/${id}/${version}/main`,
  },
  {
    name: 'model.menu.bpmn',
    to: `/model/${id}/${version}/bpmn`,
  },
  {
    name: 'model.menu.users',
    to: `/model/${id}/${version}/users`,
  },
  {
    name: 'model.menu.artefact',
    to: `/model/${id}/${version}/artefact`,
  },
  {
    name: 'model.menu.assignment',
    to: `/model/${id}/${version}/assignment`,
  },
  {
    name: 'model.menu.allocation',
    to: `/model/${id}/${version}/allocation`,
  },
];

export const modelMenuAssignmentElement = (modelId, modelVer, rootAssignmentId, assignmentId) => [
  {
    name: 'model.menu.assignment_card',
    to: `/model/${modelId}/${modelVer}/assignment/${rootAssignmentId}/${assignmentId}`,
  },
];

export const registryMenu = [
  {
    name: 'registry.menu.data',
    to: '/registry/data',
  },
  {
    name: 'registry.menu.model',
    to: '/registry/model',
  },
  {
    name: 'registry.menu.integration',
    to: '/registry/integration',
  },
  {
    name: 'registry.menu.monitoring',
    to: '/registry/monitoring',
  },
  {
    name: 'registry.menu.validation',
    to: '/registry/validation',
  },
];

export const registryMenuElement = (id, version, card) => [
  {
    name: 'model.menu.main',
    to: `/registry/${card}/${id}/${version}/main`,
  },
  {
    name: 'model.menu.bpmn',
    to: `/registry/${card}/${id}/${version}/bpmn`,
  },
  {
    name: 'model.menu.users',
    to: `/registry/${card}/${id}/${version}/users`,
  },
  {
    name: 'model.menu.artefact',
    to: `/registry/${card}/${id}/${version}/artefact`,
  },
];

export const settingsMenuElement = [
  {
    name: 'settings.users',
    to: `/settings/users`,
    filter: true,
    allow: ['auditor', 'auditor_lead'],
  },
];

export const adminMenuElement = [
  {
    name: 'admin.artefact',
    to: '/admin/artefact',
    filter: true,
    allow: ['admin', 'admin_it'],
  },
  {
    name: 'admin.hr',
    to: '/admin/hr',
    filter: true,
    allow: ['admin', 'admin_it'],
  },
];

export const assignmentMenu = [
  {
    name: 'assignment.menu.all',
    to: '/assignment',
  },
  {
    name: 'assignment.menu.new',
    to: '/assignment/new',
    filter: true,
    allow: ['validator_lead', 'validator'],
  },
];

export const assignmentMenuElement = (rootAssignmentId, assignmentId) => [
  {
    name: 'assignment.menu.card',
    to: `/assignment/${rootAssignmentId}/${assignmentId}`,
  },
];

export const SUM_MF_PREFIX = '/sum';
