import { useQuery } from '@apollo/client';
import { useMemo } from 'react';

import { GET_ARTEFACT_BY_ID } from './queries';

function compare(a, b) {
  if (a.stringForSorting < b.stringForSorting) {
    return -1;
  }
  if (a.stringForSorting > b.stringForSorting) {
    return 1;
  }
  return 0;
}

function getParentValues(artefactParentValueId, artefactValues, parentValues = []) {
  if (artefactParentValueId) {
    const parentValue = artefactValues.find(({ ARTEFACT_VALUE_ID }) => ARTEFACT_VALUE_ID === artefactParentValueId);

    return getParentValues(parentValue?.ARTEFACT_PARENT_VALUE_ID, artefactValues, [
      parentValue?.ARTEFACT_VALUE,
      ...parentValues,
    ]);
  }

  return parentValues;
}

export function useArtefact(artefactId) {
  const { data, loading } = useQuery(GET_ARTEFACT_BY_ID, {
    variables: {
      artefactId,
    },
  });

  const artefactOptionsList = useMemo(() => {
    if (data) {
      return data.artefactById?.VALUES.map(
        ({ ARTEFACT_VALUE_ID, ARTEFACT_VALUE, ARTEFACT_PARENT_VALUE_ID, ARTEFACT_ID }, _, artefactValues) => {
          const parentValues = getParentValues(ARTEFACT_PARENT_VALUE_ID, artefactValues);

          return {
            id: ARTEFACT_VALUE_ID,
            value: ARTEFACT_VALUE.toLowerCase(),
            label: ARTEFACT_VALUE,
            stringForSorting: [...parentValues, ARTEFACT_VALUE].join(' '),
            nestingValues: parentValues,
            artefactId: ARTEFACT_ID,
          };
        },
      ).sort(compare);
    }

    return [];
  }, [data]);

  return {
    artefactOptionsList,
    loading,
  };
}
