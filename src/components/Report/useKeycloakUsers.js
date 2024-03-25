import { useQuery } from '@apollo/client';
import { useMemo } from 'react';

import { GET_KEYCLOAK_USERS_BY_GROUPS } from './queries';

export function useKeycloakUsers(groups) {
  const { data, loading } = useQuery(GET_KEYCLOAK_USERS_BY_GROUPS, {
    variables: {
      groups,
    },
  });

  const usersList = useMemo(() => {
    if (data) {
      return data.keycloakUsers.map(({ id, firstName, lastName }) => ({
        id,
        value: `${firstName} ${lastName}`.toLowerCase(),
        label: `${firstName} ${lastName}`,
      }));
    }

    return [];
  }, [data]);

  return {
    usersList,
    loading,
  };
}
