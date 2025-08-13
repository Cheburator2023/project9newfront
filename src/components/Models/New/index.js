import React from 'react';
import useSWR from 'swr';

import Form from './Form';
import { activeQuery, inactiveQuery } from './query';

const Home = () => {
  const { data: activeData, error: activeError } = useSWR(activeQuery, { refreshInterval: 5000 });
  const { data: inactiveData, error: inactiveError } = useSWR(inactiveQuery, { refreshInterval: 5000 });

  if (!activeData || !inactiveData) return <div>Loading ...</div>;

  if (activeError || inactiveError) return <div>Error occurred.</div>;

  return <Form data={ { ...activeData, cards: [ ...activeData.cards, ...inactiveData.cards ] } }/>;
};

export default Home;
