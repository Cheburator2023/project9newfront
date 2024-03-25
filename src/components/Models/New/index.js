import React from 'react';
import useSWR from 'swr';

import Form from './Form';
import query from './query';

const Home = () => {
  const { data, error } = useSWR(query, { refreshInterval: 5000 });

  if (!data) return <div>Loading ...</div>;

  return <Form data={data} />;
};

export default Home;
