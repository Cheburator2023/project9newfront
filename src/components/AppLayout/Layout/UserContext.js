import { createContext } from 'react';

export const UserContext = createContext({
  realm_access: {
    roles: [],
  },
  roles: [],
  name: '',
  groups: [],
  preferred_username: '',
  given_name: '',
  family_name: '',
});
