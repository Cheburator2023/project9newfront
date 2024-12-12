import { useQuery } from '@apollo/client';
import { makeStyles } from '@material-ui/core/styles';
import React, { useState, useEffect } from 'react';

import { GET_USER_TASKS } from './queries';

import DnD from '../../../shared/Charts/DnD';

import Search from '../../../shared/View/Search';

const styles = makeStyles((theme) => ({
  header: {
    display: 'flex',
    marginBottom: theme.spacing(3),
    padding: '8px',
  },
  spacer: {
    flex: '1 1 100%',
  },
}));

const TaskLeadPanel = () => {
  const [searchRequest, setSearchRequest] = useState('');
  const [searchResult, setSearchResult] = useState([]);
  const { data, refetch } = useQuery(GET_USER_TASKS);

  useEffect(() => {
    if (!searchRequest) return setSearchResult([]);
    let isNothingFound = true;
    // eslint-disable-next-line no-use-before-define
    const searchedData = dndData.map((item) => {
      const tasksFound = item.tasks.filter(
        (task) =>
          task.MODEL.MODEL_ALIAS.toLowerCase().includes(searchRequest.toLowerCase()) ||
          task.MODEL.MODEL_NAME.toLowerCase().includes(searchRequest.toLowerCase()) ||
          task.name.toLowerCase().includes(searchRequest.toLowerCase()),
      );

      if (tasksFound.length) {
        isNothingFound = false;
      }

      return {
        ...item,
        tasks: tasksFound.length ? tasksFound : [],
      };
    });

    setSearchResult(isNothingFound ? null : searchedData);
  }, [data, searchRequest]);

  const classes = styles();

  if (!data) return <div>Loading ...</div>;

  const { users, tasks } = data.lead;

  const userData = users.map((item) => ({
    ...item,
    tasks: tasks.filter((t) => t.assignee === item.username),
    value: tasks.filter((t) => t.assignee === item.username).length
      ? tasks.length / tasks.filter((t) => t.assignee === item.username).length
      : 0,
    count: tasks.length,
  }));

  const dndData = [
    {
      id: 'open',
      username: 'Открытые задачи',
      tasks: tasks.filter((t) => !t.assignee),
      value: tasks.filter((t) => !t.assignee).length ? tasks.length / tasks.filter((t) => !t.assignee).length : 0,
      count: tasks.length,
    },
    ...userData,
  ];

  return (
    <div>
      <div className={classes.header}>
        <Search handleSearch={setSearchRequest} />
        <div className={classes.spacer} />
      </div>
      {searchResult ? (
        <DnD data={searchResult.length ? searchResult : dndData} mutate={refetch} />
      ) : (
        <p>Ничего не найдено</p>
      )}
    </div>
  );
};

export default React.memo(TaskLeadPanel);

