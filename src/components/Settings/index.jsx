import { useQuery } from '@apollo/client';
import React, { useState, useMemo, useCallback } from 'react';

import { headers } from './constants';
import { GET_KEYCLOAK_USERS_AND_GROUPS } from './queries';

import { Table } from '../../shared/View/Table';

const Home = () => {
  const [selectedGroups, setSelectedGroups] = useState(['auditor']);

  // Fetch data
  const vars = useMemo(
    () => ({
      groups: selectedGroups.length > 0 ? selectedGroups : ['auditor'],
    }),
    [selectedGroups],
  );

  const { data } = useQuery(GET_KEYCLOAK_USERS_AND_GROUPS, {
    variables: { groups: vars.groups },
  });

  const groups = useMemo(
    () => data?.keycloakGroups.map((d) => d.name).filter((d) => d !== 'departament'),
    [data?.keycloakGroups],
  );

  const tableRows = useMemo(
    () =>
      data?.keycloakUsers.map(({ id, username, email, firstName, lastName, group }) => ({
        id: {
          value: id,
        },
        username: {
          value: username,
        },
        email: {
          value: email,
        },
        firstName: {
          value: firstName,
        },
        lastName: {
          value: lastName,
        },
        group: {
          value: group,
        },
      })),
    [data?.keycloakUsers],
  );

  const handleClickOnGroup = useCallback(
    (group) => {
      let newSelectedGroups;

      if (selectedGroups.includes(group)) {
        newSelectedGroups = selectedGroups.filter((selectedGroup) => selectedGroup !== group);
      } else {
        newSelectedGroups = [...selectedGroups, group];
      }

      setSelectedGroups(newSelectedGroups);
    },
    [selectedGroups],
  );

  if (!data) return <div>Loading...</div>;

  return (
    <Table
      name="user"
      headers={headers}
      rows={tableRows}
      rowsPerPageDefault={10}
      groupsValue={selectedGroups}
      groups={groups}
      setGroup={handleClickOnGroup}
    />
  );
};

export default Home;
