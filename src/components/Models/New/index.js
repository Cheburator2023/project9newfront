import React from 'react'
import useSWR from 'swr'

import Form from './Form'
import { activeQuery, inactiveQuery } from './query'

const Home = () => {
  const { data: activeData, error: activeError } = useSWR(activeQuery, {
    onErrorRetry: (error, key, config, revalidate, { retryCount }) => {
      // Only retry on errors up to 10 times
      if (retryCount <= 10) {
        setTimeout(() => revalidate({ retryCount }), 1000 * retryCount)
      }
    },
  })

  const { data: inactiveData, error: inactiveError } = useSWR(inactiveQuery, {
    onErrorRetry: (error, key, config, revalidate, { retryCount }) => {
      if (retryCount <= 10) {
        setTimeout(() => revalidate({ retryCount }), 1000 * retryCount)
      }
    },
  })

  if (!activeData || !inactiveData) return <div>Loading...</div>

  if (activeError || inactiveError) return <div>Error occurred.</div>

  return <Form data={{ ...activeData, cards: [...activeData.cards, ...inactiveData.cards] }} />
}

export default Home
