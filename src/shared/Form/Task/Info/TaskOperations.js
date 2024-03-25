import { ListItem, ListItemText, ListItemIcon, Typography } from '@material-ui/core';
import { FastRewind, Done } from '@material-ui/icons';
import moment from 'moment';
import React, { useMemo } from 'react';

import { TASK_OPERATIONS_TYPE } from './constants';

import t from '../../../../utils/translator/translatorFunc';

const sortByDate = (a, b) =>
  moment(b.createDate.timestampt, 'YYYY-MM-DDTHH:mm:ss.SSSZ') -
  moment(a.createDate.timestampt, 'YYYY-MM-DDTHH:mm:ss.SSSZ');

const ListItemOperation = ({ icon, label, user, createDate }) => (
  <ListItem component="div">
    <ListItemIcon>{icon}</ListItemIcon>
    <ListItemText
      primary={label}
      secondary={
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <Typography component="span" variant="body2" color="textPrimary">
            {user}
          </Typography>
          <Typography component="span" variant="body2">
            {createDate}
          </Typography>
        </div>
      }
    />
  </ListItem>
);

export function TaskOperations({ isTaskCompleted, operations }) {
  const taskOperation = useMemo(() => {
    if (!operations) {
      return null;
    }

    if (isTaskCompleted && operations.complete.length) {
      const lastOperation = operations.complete.sort(sortByDate)[0];

      return {
        type: TASK_OPERATIONS_TYPE.complete,
        operation: lastOperation,
      };
    }

    if (operations.rollback.length) {
      const lastOperation = operations.rollback.sort(sortByDate)[0];

      return {
        type: TASK_OPERATIONS_TYPE.rollback,
        operation: lastOperation,
      };
    }
  }, [isTaskCompleted, operations]);

  if (!taskOperation) {
    return null;
  }

  const { type, operation } = taskOperation;

  return type === TASK_OPERATIONS_TYPE.complete ? (
    <ListItemOperation
      key={operation.id}
      icon={<Done />}
      label={t(`task.task_completed_by`)}
      user={operation.userName}
      createDate={operation.createDate.dateFormatted}
    />
  ) : (
    <ListItemOperation
      key={operation.id}
      icon={<FastRewind />}
      label={t(`task.task_rolled_back_by`)}
      user={operation.userName}
      createDate={operation.createDate.dateFormatted}
    />
  );
}
