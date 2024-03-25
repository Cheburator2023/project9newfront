import React, { useMemo } from 'react';

import useSWR from 'swr';

import query from './query';
import Assignment from './Table';

const Main = () => {
  const vars = useMemo(
    () => ({
      taskId: 'assignment_mock',
    }),
    [],
  );

  const { data } = useSWR([query, vars], {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  });

  if (!data) return <div>Loading...</div>;

  return <Assignment data={data} />;
};

export default React.memo(Main);
