const MODEL_ACTION_TYPES = {
  rollback: 'rollback',
  stop: 'stop',
  remove: 'remove',
};

const MODEL_STATUSES_FOR_REMOVE_MODEL = ['Внедрена в ПИМ', 'Разработана, не внедрена'];

const MODEL_SUSPEND_STAGE_NAMES = ['Отмена разработки', 'Вывод из эксплуатации'];

const INSTANCES_FOR_REMOVE_MODEL = ['monitoring', 'validation', 'fullvalidation'];
const NEW_INSTANCES_FOR_REMOVE_MODEL = ['fast_model_process', 'test_preprod_transfer_prod'];

const USER_GROUPS_FOR_REMOVE_MODEL = ['ds_lead', 'mipm', 'modelops'];
const USER_GROUPS_FOR_ROLLBACK_MODEL = ['ds', 'mipm'];
const USER_GROUPS_FOR_EDIT_ARTEFACT = ['ds_lead', 'mipm', 'ds'];
const USER_GROUPS_FOR_STOP_MODEL = ['ds_lead', 'mipm', 'ds'];

export {
  MODEL_ACTION_TYPES,
  USER_GROUPS_FOR_ROLLBACK_MODEL,
  USER_GROUPS_FOR_REMOVE_MODEL,
  INSTANCES_FOR_REMOVE_MODEL,
  USER_GROUPS_FOR_EDIT_ARTEFACT,
  NEW_INSTANCES_FOR_REMOVE_MODEL,
  USER_GROUPS_FOR_STOP_MODEL,
  MODEL_STATUSES_FOR_REMOVE_MODEL,
  MODEL_SUSPEND_STAGE_NAMES,
};
