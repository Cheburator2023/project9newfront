import { useMemo } from 'react';
import useSWR from 'swr';

import { activeQuery, inactiveQuery } from './query';

/**
 * Custom hook for managing form data fetching
 */
export const useFormData = () => {
  // Fetch active models data
  const { 
    data: activeData, 
    error: activeError, 
    isLoading: activeLoading,
    mutate: mutateActive 
  } = useSWR(activeQuery, {
    // Cache for 5 minutes since this data doesn't change often
    dedupingInterval: 5 * 60 * 1000,
    // Retry failed requests
    errorRetryCount: 3,
    errorRetryInterval: 1000,
  });

  // Fetch inactive models data
  const { 
    data: inactiveData, 
    error: inactiveError, 
    isLoading: inactiveLoading,
    mutate: mutateInactive 
  } = useSWR(inactiveQuery, {
    dedupingInterval: 5 * 60 * 1000,
    errorRetryCount: 3,
    errorRetryInterval: 1000,
  });

  // Combine and memoize the data
  const combinedData = useMemo(() => {
    if (!activeData || !inactiveData) return null;

    return {
      ...activeData,
      cards: [
        ...(activeData.cards || []),
        ...(inactiveData.cards || [])
      ]
    };
  }, [activeData, inactiveData]);

  // Determine loading state - consider loading if either request is loading OR if no data yet
  const isLoading = activeLoading || inactiveLoading || (!activeData && !activeError) || (!inactiveData && !inactiveError);

  // Determine error state - only show error if both requests have failed or if we have data but one failed
  const error = (activeError && inactiveError) || 
                (activeError && inactiveData) || 
                (inactiveError && activeData);

  const errorMessage = activeError && inactiveError
    ? 'Ошибка загрузки данных моделей'
    : activeError 
    ? 'Ошибка загрузки активных моделей' 
    : inactiveError 
    ? 'Ошибка загрузки неактивных моделей' 
    : null;

  // Refresh function
  const refresh = () => {
    mutateActive();
    mutateInactive();
  };

  return {
    data: combinedData,
    isLoading,
    error,
    errorMessage,
    refresh,
    // Individual data for debugging
    activeData,
    inactiveData,
    activeLoading,
    inactiveLoading,
  };
}; 