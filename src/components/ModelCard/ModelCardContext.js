import { createContext } from 'react';

export const ModelCardContext = createContext({
  rollbackTree: [],
  isRollbackSubmitted: false,
  toggleRollbackStatus: () => null,
  setRollbackTree: (newRollbackTree) => null,
});
