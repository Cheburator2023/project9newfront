import moment from 'moment';

import t from '../../../../utils/translator/translatorFunc';

export const headers = [
  {
    key: 'assignment_uo_name',
    title: t('assignment.assignment_uo_name'),
  },
  {
    key: 'assignment_text',
    title: t('assignment.assignment_text'),
  },
  {
    key: 'assignment_department',
    title: t('assignment.assignment_department'),
  },
  {
    key: 'assignment_initial_end_date',
    title: t('assignment.assignment_initial_end_date'),
  },
  {
    key: 'assignment_actual_end_date',
    title: t('assignment.assignment_actual_end_date'),
  },
  {
    key: 'assignment_status',
    title: t('assignment.assignment_status'),
  },
  {
    key: 'assignment_model',
    title: t('assignment.assignment_model'),
  },
  {
    key: 'assignment_risk_type',
    title: t('assignment.assignment_risk_type'),
  },
  {
    key: 'effective_from',
    title: t('assignment.effective_from'),
  },
];

export const filters = ['assignment_department', 'assignment_risk_type', 'assignment_model_risk'].map((item) =>
  item.toLowerCase(),
);

export const getAssignmentInitialEndDateEvent = ({ END_EVENT, END_DATE }) => END_EVENT || END_DATE;

export const getAssignmentActualEndDateEvent = (rootAssignment, currentAssignment) => {
  let actualEndDateEvent = currentAssignment.ARTEFACTS.find((a) =>
    ['assignment_end_date_text', 'assignment_end_date'].includes(a.ARTEFACT_TECH_LABEL),
  )?.VALUES[0].ARTEFACT_STRING_VALUE;

  const actualEndDate = moment(actualEndDateEvent, 'YYYY-MM-DD', true);
  if (actualEndDate.isValid()) actualEndDateEvent = actualEndDate.format('DD.MM.YYYY');

  let initialEndDateEvent = getAssignmentInitialEndDateEvent(rootAssignment);

  const initialEndDate = moment(initialEndDateEvent, 'DD.MM.YYYY', true);
  if (initialEndDate.isValid()) initialEndDateEvent = initialEndDate.format('YYYY-MM-DD');

  const { ASSIGNMENTS } = rootAssignment;

  return [...ASSIGNMENTS]
    .sort((a, b) => moment(a.EFFECTIVE_TO, 'DD.MM.YYYY HH:mm') - moment(b.EFFECTIVE_TO, 'DD.MM.YYYY HH:mm'))
    .filter((assignment) =>
      moment(assignment.EFFECTIVE_TO, 'DD.MM.YYYY HH:mm').isSameOrBefore(
        moment(currentAssignment.EFFECTIVE_TO, 'DD.MM.YYYY HH:mm'),
      ),
    )
    .some((assignment) =>
      assignment.ARTEFACTS.some(
        (a) =>
          ['assignment_end_date_text', 'assignment_end_date'].includes(a.ARTEFACT_TECH_LABEL) &&
          a.VALUES[0].ARTEFACT_STRING_VALUE !== initialEndDateEvent,
      ),
    )
    ? actualEndDateEvent
    : null;
};

export const assignmentStatusTransform = (rootAssignment, currentAssignment) => {
  const { STATUS } = rootAssignment;

  if (STATUS.toLowerCase() !== 'открыто') {
    return STATUS;
  }

  const initialEndDateEvent = getAssignmentInitialEndDateEvent(rootAssignment);
  const actualEndDateEvent = getAssignmentActualEndDateEvent(rootAssignment, currentAssignment);

  const date = moment(actualEndDateEvent || initialEndDateEvent, 'DD.MM.YYYY', true);

  if (!date.isValid || !moment().isAfter(date)) {
    return STATUS;
  }

  return 'Просрочено';
};
