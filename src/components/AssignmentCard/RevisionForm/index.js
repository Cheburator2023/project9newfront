import React, { useMemo } from 'react';

import useSWR from 'swr';

import Form from './Form';
import query from './query';

import Loader from '../../../shared/Loader';

const RevisionForm = (props) => {
  const vars = useMemo(
    () => ({
      taskId: 'assignment_reopen_mock',
    }),
    [],
  );

  const { data, error } = useSWR([query, vars]);
  if (!data) return <Loader {...props} message="Loading..." />;

  return <Form {...props} data={data} />;
};

export default (props) => props.open && <RevisionForm {...props} />;
