import React, { useMemo } from 'react';
import useSWR from 'swr';

import Form from './Form';
import query from './query';

const NewAssignment = () => {
  const vars = useMemo(
    () => ({
      taskId: 'assignment_mock',
      completeTaskId: 'assignment_complete_mock',
    }),
    [],
  );

  const { data, error } = useSWR([query, vars]);

  if (!data) return <div>Loading...</div>;

  return <Form data={data} />;
};

export default NewAssignment;
