import { useMemo } from 'react';
import useSWR from 'swr';

import query from './query';

import Assignments from '../../Assignments/Main/Table';

const Home = ({ rootAssignments }) => {
  const vars = useMemo(
    () => ({
      taskId: 'assignment_mock',
    }),
    [],
  );

  const { data, error } = useSWR([query, vars]);

  if (!data) return <div>Loading...</div>;

  return <Assignments data={{ ...data, rootAssignments }} />;
};

export default Home;
