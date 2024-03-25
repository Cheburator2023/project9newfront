const Home = [
  {
    componentName: 'Dashboard',
    path: '/home',
    exact: true,
    name: 'page.home',
  },
];

const Task = [
  {
    componentName: 'Task',
    path: '/task',
    exact: true,
    name: 'page.task',
  },
  {
    componentName: 'Task/Control',
    path: '/task/control',
    exact: true,
    name: 'page.task.control',
  },
  {
    componentName: 'Task',
    path: '/task/:filter',
    exact: true,
    name: 'page.task.filter',
  },
];

const Model = [
  {
    componentName: 'Models/Main',
    path: '/model',
    exact: true,
    name: 'page.model',
  },
  {
    componentName: 'Models/New',
    path: '/model/new',
    exact: true,
    name: 'page.model.new',
  },
  {
    componentName: 'Models/Main',
    path: '/model/:filter',
    exact: true,
    name: 'page.model.filter',
  },
  {
    componentName: 'ModelCard',
    path: '/model/:id/:version',
    exact: true,
    name: 'page.model.element',
  },
  {
    componentName: 'ModelCard',
    path: '/model/:id/:version/:content',
    exact: true,
    name: 'page.model.element.info',
  },
  {
    componentName: 'AssignmentCard',
    path: '/model/:id/:version/assignment/:root_assignment_id/:assignment_id',
    exact: true,
    name: 'page.model.element.assignment.card',
  },
];

const Registry = [
  {
    componentName: 'Registry',
    path: '/registry',
    exact: true,
    name: 'registry.main',
  },
  {
    componentName: 'Registry',
    path: '/registry/:card',
    exact: true,
    name: 'registry.card',
  },
  {
    componentName: 'ModelCard',
    path: '/registry/:card/:id/:version',
    exact: true,
    name: 'registry.card.element',
  },
  {
    componentName: 'ModelCard',
    path: '/registry/:card/:id/:version/:content',
    exact: true,
    name: 'registry.card.element',
  },
  {
    componentName: 'Report',
    path: '/report',
    exact: true,
    name: 'page.report',
  },
];

const Users = [
  {
    componentName: 'Account',
    path: '/account',
    exact: true,
    name: 'page.account',
  },
  {
    componentName: 'Admin',
    path: '/Admin',
    exact: true,
    name: 'page.admin',
  },
  {
    componentName: 'Admin',
    path: '/Admin/:action',
    exact: true,
    name: 'page.admin',
  },
];

const Settings = [
  {
    componentName: 'Settings',
    path: '/settings',
    exact: true,
    name: 'page.settings',
  },
  {
    componentName: 'Settings',
    path: '/settings/:action',
    exact: true,
    name: 'page.settings',
  },
];

const Scale = [
  {
    componentName: 'Scales/Active',
    path: '/scale',
    exact: true,
    name: 'page.scale.active',
  },
  {
    componentName: 'Scales/Archived',
    path: '/scale/archived',
    exact: true,
    name: 'page.scale.archived',
  },
  {
    componentName: 'Scales/New',
    path: '/scale/new',
    exact: true,
    name: 'page.scale.new',
  },
  {
    componentName: 'ScaleCard',
    path: '/scale/element/:id',
    exact: true,
    name: 'page.scale.element',
  },
];

const Assignment = [
  {
    componentName: 'Assignments/Main',
    path: '/assignment',
    exact: true,
    name: 'page.assignment.all',
  },
  {
    componentName: 'Assignments/New',
    path: '/assignment/new',
    exact: true,
    name: 'page.assignment.new',
  },
  {
    componentName: 'AssignmentCard',
    path: '/assignment/:root_assignment_id/:assignment_id',
    exact: true,
    name: 'page.assignment.card',
  },
];

const CoefficientM = [
  {
    componentName: 'CoefficientM',
    path: '/coefficient_m',
    exact: true,
    name: 'page.coefficient_m',
  },
];

export default []
  .concat(Home)
  .concat(Task)
  .concat(Model)
  .concat(Registry)
  .concat(Users)
  .concat(Settings)
  .concat(Scale)
  .concat(Assignment)
  .concat(CoefficientM);
