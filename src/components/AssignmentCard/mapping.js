import { IconButton, Link, List, ListItem, Tooltip } from '@material-ui/core';
import { CloudUpload } from '@material-ui/icons';

import { artefactFields, assignmentFields, fieldsFilterItems, headers } from './config';
import handleFileUpload from './helpers/downloadFiles';

import t from '../../utils/translator/translatorFunc';

import {
  assignmentStatusTransform,
  getAssignmentActualEndDateEvent,
  getAssignmentInitialEndDateEvent,
} from '../Assignments/Main/Table/config';

const getFieldsFilter = (currentStatus, arhived) => (field) => {
  let filteredFields = [];

  if (arhived) filteredFields = filteredFields.concat(fieldsFilterItems.find((i) => i.archived)?.filter || []);
  else
    filteredFields = filteredFields.concat(
      fieldsFilterItems.find((i) => i.status?.toUpperCase() === currentStatus.toUpperCase())?.filter || [],
    );

  return !filteredFields.map((f) => f.toUpperCase()).includes(field.toUpperCase());
};

export const getAssignmentMeta = (rootAssignment, assignmentId) => {
  const activeAssignmentId = rootAssignment.ASSIGNMENTS.find((a) => a.EFFECTIVE_TO === '31.12.9999 23:59')?.ID;
  const archived = assignmentId !== activeAssignmentId;
  return { activeAssignmentId, archived };
};

export const mapFields = (rootAssignment, assignment, api) => {
  const [{ key: labelHeaderdKey }, { key: valueHeaderKey }] = headers;
  const { archived } = getAssignmentMeta(rootAssignment, assignment.ID);
  const fieldsFilter = getFieldsFilter(rootAssignment.STATUS, archived);

  const fields = assignmentFields.filter(fieldsFilter).reduce((acc, field) => {
    let assignmentVal;

    switch (field.toLowerCase()) {
      case 'assignment_status': {
        assignmentVal = assignmentStatusTransform(rootAssignment, assignment);
        break;
      }
      case 'assignment_initial_end_date': {
        assignmentVal = getAssignmentInitialEndDateEvent(rootAssignment);
        break;
      }
      case 'assignment_actual_end_date': {
        assignmentVal = getAssignmentActualEndDateEvent(rootAssignment, assignment);
        break;
      }
      default: {
        // eslint-disable-next-line no-prototype-builtins
        if (rootAssignment.hasOwnProperty(field)) assignmentVal = rootAssignment[field];

        if (!assignmentVal) assignmentVal = assignment[field] || 'Поле не заполнено';
      }
    }

    return [
      ...acc,
      {
        [labelHeaderdKey]: t(`assignment.${field}`),
        [valueHeaderKey]: assignmentVal,
      },
    ];
  }, []);

  fields.push(
    ...artefactFields.filter(fieldsFilter).reduce((acc, artefactField) => {
      const artefact = assignment.ARTEFACTS.find((a) => a.ARTEFACT_TECH_LABEL === artefactField);

      if (!artefact) return acc;

      const { ARTEFACT_TYPE_DESC, VALUES } = artefact;

      let artefactVal;

      switch (artefactField) {
        case 'assignment_model': {
          artefactVal = (
            <List component="div" disablePadding>
              {artefact.VALUES.map(({ ARTEFACT_STRING_VALUE }) => {
                const rootModelId = ARTEFACT_STRING_VALUE.split('-')[0].split('model')[1];
                const modelVersion = ARTEFACT_STRING_VALUE.split('v')[1];
                return (
                  <ListItem key={ARTEFACT_STRING_VALUE} style={{ paddingLeft: 0 }}>
                    <Link href={`/model/${rootModelId}/${modelVersion}`} target="_blank">
                      {ARTEFACT_STRING_VALUE}
                    </Link>
                  </ListItem>
                );
              })}
            </List>
          );

          break;
        }
        default: {
          if (ARTEFACT_TYPE_DESC === 'file_object_storage') {
            artefact.ARTEFACT_VALUE = VALUES.map((v) => v.ARTEFACT_VALUE || v.ARTEFACT_STRING_VALUE).join('::');

            if (artefact.ARTEFACT_VALUE)
              artefactVal = (
                <div>
                  <Tooltip title="Скачать файл">
                    <IconButton
                      onClick={() => handleFileUpload(api, artefact, rootAssignment.ID)}
                      style={{ padding: `0 4px` }}
                    >
                      <CloudUpload />
                    </IconButton>
                  </Tooltip>
                </div>
              );
          }

          if (!artefactVal)
            artefactVal = VALUES.map(
              (v) => v.ARTEFACT_VALUE || v.ARTEFACT_ORIGINAL_VALUE || v.ARTEFACT_STRING_VALUE || 'Поле не заполнено',
            ).join('::');
        }
      }

      return [
        ...acc,
        {
          [labelHeaderdKey]: artefact.ARTEFACT_LABEL,
          [valueHeaderKey]: artefactVal,
        },
      ];
    }, []),
  );

  return fields;
};
