import {
  taskMenu,
  modelMenu,
  registryMenu,
  modelMenuElement,
  registryMenuElement,
  settingsMenuElement,
  adminMenuElement,
  scaleMenu,
  assignmentMenu,
  assignmentMenuElement,
  modelMenuAssignmentElement,
} from '../Layout/constants';

const reqExpTask = new RegExp('^/task[a-z0-9]*');
const reqExpModel = new RegExp('^/model[a-z]*');
const reqExpModelElement = new RegExp('^/model/[a-z0-9]*/[0-9]{1}[0-9]*');
const reqExpRegistry = new RegExp('^/registry[a-z]*');
const reqExpRegistryElement = new RegExp('^/registry/[a-z]*/[a-z0-9]*/[a-z0-9]*');
const reqExpSettings = new RegExp('^/settings[a-z]*');
const reqExpAdmin = new RegExp('^/admin[a-z]*');
const reqExpScale = new RegExp('^/scale[a-z]*');
const reqExpScaleElement = new RegExp('^/scale/element/[a-z0-9]*');
const regExpAssignment = new RegExp('^/assignment[a-z]*');
const regExpAssignmentElement = new RegExp('^/assignment*/[0-9]*/[0-9]*');
const reqExpModelAssignmentElement = new RegExp('^/model/[a-z0-9]*/[0-9]{1}[0-9]*/assignment/[0-1]*');

const getModelId = (path) => path.split('/')[2];
const getModelVersion = (path) => path.split('/')[3];
const getModelRootAssignmentId = (path) => path.split('/')[5];
const getModelAssignmentId = (path) => path.split('/')[6];

const getRegistryModelId = (path) => path.split('/')[3];
const getRegistryModelVersion = (path) => path.split('/')[4];
const getRegistryModelCard = (path) => path.split('/')[2];

const getScaleId = (path) => path.split('/')[3];

const getRootAssignmentId = (path) => path.split('/')[2];
const getAssignmentId = (path) => path.split('/')[3];

// eslint-disable-next-line import/no-anonymous-default-export
export default (path) => {
  switch (true) {
    case reqExpTask.test(path):
      return {
        items: taskMenu,
        header: ['task.default'],
      };
    case reqExpModelAssignmentElement.test(path): {
      const modelIdAssignment = getModelId(path);
      const modelVersionAssinment = getModelVersion(path);
      const modelRootAssignmentId = getModelRootAssignmentId(path);
      const modelAssignmentId = getModelAssignmentId(path);
      return {
        items: modelMenuAssignmentElement(
          modelIdAssignment,
          modelVersionAssinment,
          modelRootAssignmentId,
          modelAssignmentId,
        ),
        header: [
          'model.default',
          `${modelIdAssignment}-v${modelVersionAssinment}`,
          `Поручение №${modelRootAssignmentId}`,
        ],
      };
    }
    case reqExpModelElement.test(path): {
      const modelId = getModelId(path);
      const modelVersion = getModelVersion(path);
      return {
        items: modelMenuElement(modelId, modelVersion),
        header: ['model.default', `${modelId}-v${modelVersion}`],
      };
    }
    case reqExpModel.test(path):
      return {
        items: modelMenu,
        header: ['model.default'],
      };
    case reqExpRegistryElement.test(path): {
      const registryId = getRegistryModelId(path);
      const registryVersion = getRegistryModelVersion(path);
      const registryCard = getRegistryModelCard(path);
      return {
        items: registryMenuElement(registryId, registryVersion, registryCard),
        header: ['registry.default', `registry.menu.${registryCard}`, `${registryId}-v${registryVersion}`],
      };
    }
    case reqExpRegistry.test(path):
      return {
        items: registryMenu,
        header: ['registry.default'],
      };
    case reqExpSettings.test(path):
      return {
        items: settingsMenuElement,
        header: ['settings.default'],
      };
    case reqExpAdmin.test(path):
      return {
        items: adminMenuElement,
        header: ['admin.default'],
      };
    case reqExpScaleElement.test(path):
      return {
        items: [],
        header: ['scale.default', getScaleId(path)],
      };
    case reqExpScale.test(path):
      return {
        items: scaleMenu,
        header: ['scale.default'],
      };
    case regExpAssignmentElement.test(path): {
      const rootAssignmentId = getRootAssignmentId(path);
      const assignmentId = getAssignmentId(path);
      return {
        items: assignmentMenuElement(rootAssignmentId, assignmentId),
        header: ['assignment.default', `Поручение №${rootAssignmentId}`],
      };
    }
    case regExpAssignment.test(path):
      return {
        items: assignmentMenu,
        header: ['assignment.default'],
      };
    default: {
      const items = path.split('/');
      return {
        items: [
          {
            name: `menu.${items[1]}`,
            to: path,
          },
        ],
        header: [`menu.${items[1]}`],
      };
    }
  }
};
