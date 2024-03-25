import { GraphQLClient } from 'graphql-request';
import React, { createContext, useContext } from 'react';
import { useCookies } from 'react-cookie';

import { AppConfigContext } from '../../components/App/AppConfigContext';

export const Provider = createContext();

export const withFetch = (Component) => (props) =>
  <Provider.Consumer>{(context) => <Component {...props} {...context} />}</Provider.Consumer>;

const FetchProvider = (props) => {
  const { UI_BACKEND_URL } = useContext(AppConfigContext);

  const [{ token }] = useCookies(['token']);
  const Authorization = `Bearer ${token}`;

  const API = `${UI_BACKEND_URL}/graphql`;
  const client = new GraphQLClient(API, { headers: { Authorization } });
  const apiFetch = ({ path, body, headers, json }) =>
    fetch(`${UI_BACKEND_URL}${path}`, {
      method: 'POST',
      headers: {
        Authorization,
        ...headers,
      },
      body,
    }).then((res) => (!json ? res.json() : res));

  const graphqlFetch = ({ query, vars }) => client.request(query, vars);

  return <Provider.Provider value={{ graphql: graphqlFetch, api: apiFetch }}>{props.children}</Provider.Provider>;
};

export default FetchProvider;
