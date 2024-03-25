import { useQuery } from '@apollo/client';
import React, { useCallback, useMemo, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';

import { headers } from './constants';

import { GET_TASKS } from './queries';

import TaskModal from '../../shared/Form/Task';
import { Table } from '../../shared/View/Table';

import { UserContext } from '../AppLayout/Layout/UserContext';

const Task = () => {
  const { filter } = useParams();
  const [selectedTask, setSelectedTask] = useState(null);
  const user = useContext(UserContext);

  const { data, refetch } = useQuery(GET_TASKS);

  const tableRows = useMemo(
    () =>
      data?.tasks
        .filter(({ assignee }) => (filter === 'my' ? assignee === user?.preferred_username : true))
        .map(({ MODEL, id, name, created, assignee }) => ({
          model_alias: {
            value: MODEL.MODEL_ALIAS,
          },
          model_name: {
            value: MODEL.MODEL_NAME,
          },
          name: {
            value: name,
          },
          created: {
            value: created,
          },
          assignee: {
            value: assignee,
          },
          model_id: {
            value: MODEL.MODEL_ID,
          },
          task_id: {
            value: id,
          },
        })),
    [data, filter, user.preferred_username],
  );

  const handleClickOnRow = useCallback((row) => {
    setSelectedTask({ id: row.task_id.value, modelId: row.model_id.value });
  }, []);

  const handleClickOnModalClose = useCallback(() => {
    setSelectedTask(null);
    refetch();
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <div>
      <TaskModal modelId={selectedTask?.modelId} open={selectedTask} handleClose={handleClickOnModalClose} />
      <Table
        name="task"
        headers={headers}
        rows={tableRows}
        rowsPerPageDefault={10}
        sortCol={3}
        sortDirection="desc"
        rowComponent={(row) => ({
          component: 'div',
          onClick: () => handleClickOnRow(row),
        })}
      />
    </div>
  );
};

export default Task;
