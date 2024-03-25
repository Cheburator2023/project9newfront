import { FastRewind, Done } from '@material-ui/icons';
import React, { useMemo, useEffect } from 'react';
import useSWR from 'swr';

import { headers } from './constants';
import query from './query';

import { TASK_OPERATIONS_TYPE } from '../../../../shared/Form/Task/Info/constants';
import Card from '../../../../shared/View/Card';

import './styles.css';
import { Table } from '../../../../shared/View/Table';

const Task = ({ isCompleteOperation, operation }) => (
  <div className="taskContent">
    {isCompleteOperation ? (
      <>
        <span>{operation.task.name}</span>
        <Done />
      </>
    ) : (
      <>
        <span>{operation.taskTo.name}</span>
        <FastRewind />
        <span>{operation.taskFrom.name}</span>
      </>
    )}
  </div>
);

export const TasksOperationsLogs = ({ modelId, bpmnData }) => {
  const vars = useMemo(() => ({ modelId }), [modelId]);

  const { data, mutate } = useSWR([query, vars], {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  });

  // Refetch when bpmn has been changed
  useEffect(() => {
    mutate();
  }, [bpmnData, mutate]);

  const tableRows = useMemo(() => {
    if (!(data && data.tasksOperations)) {
      return null;
    }

    const { complete, rollback } = data.tasksOperations;

    const operations = [...complete, ...rollback];

    return operations.map(({ operationType, createDate, userName, ...operation }) => {
      const isCompleteOperation = operationType === TASK_OPERATIONS_TYPE.complete;

      return {
        task: {
          value: isCompleteOperation ? operation.task.name : operation.taskTo.name,
          displayValue: <Task operation={operation} isCompleteOperation={isCompleteOperation} />,
        },
        create_date: {
          value: createDate.timestampt,
          displayValue: createDate.dateFormatted,
        },
        userName: { value: userName },
      };
    });
  }, [data]);

  if (!tableRows) {
    return null;
  }

  return (
    <div className="operationsLogsTable">
      <Card header="История изменений" disableExpand>
        <Table
          name="tasks_operations_logs"
          disableAction
          headers={headers}
          rows={tableRows}
          rowsPerPageDefault={10}
          sortCol={0}
          sortDirection="desc"
        />
      </Card>
    </div>
  );
};
