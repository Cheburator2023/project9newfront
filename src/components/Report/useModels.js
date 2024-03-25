import { useQuery } from '@apollo/client';
import { useMemo } from 'react';

import { GET_MODELS } from './queries';

export function useModels() {
  const { data, loading } = useQuery(GET_MODELS, {
    variables: {
      card: 'initialization',
      active: true,
    },
  });

  const modelsList = useMemo(() => {
    if (data) {
      return data.cards.map(({ MODEL_NAME, MODEL_ID }) => ({
        id: MODEL_ID,
        value: MODEL_NAME.toLowerCase(),
        label: MODEL_NAME,
      }));
    }

    return [];
  }, [data]);

  return {
    modelsList,
    loading,
  };
}
