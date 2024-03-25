import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import useSWR from 'swr';

import { headers } from './constants';
import query from './query';

import { Table } from '../../shared/View/Table';

import { SUM_MF_PREFIX } from '../AppLayout/Layout/constants';

const Registries = () => {
  const { card } = useParams();
  const vars = useMemo(() => ({ card: card || 'data', active: true }), [card]);
  const { data } = useSWR([query, vars]);

  const tableRows = useMemo(
    () =>
      data?.cards.map(({ MODEL_ALIAS, MODEL_NAME, MODEL_DESC, STATUS, CREATE_DATE, ROOT_MODEL_ID, MODEL_VERSION }) => ({
        model_alias: {
          value: MODEL_ALIAS,
        },
        model_name: {
          value: MODEL_NAME,
        },
        model_desc: {
          value: MODEL_DESC,
        },
        status: {
          value: Array.isArray(STATUS) ? STATUS.join(', ') : STATUS,
        },
        create_date: {
          value: CREATE_DATE.timestampt,
          displayValue: CREATE_DATE.dateFormatted,
        },
        root_model_id: {
          value: ROOT_MODEL_ID,
        },
        model_version: {
          value: MODEL_VERSION,
        },
      })),
    [data?.cards],
  );

  if (!data) return <div>Loading...</div>;

  return (
    <Table
      name="model"
      sortCol={4}
      headers={headers}
      rows={tableRows}
      rowsPerPageDefault={10}
      rowComponent={({ root_model_id, model_version }) => ({
        component: Link,
        to: `${SUM_MF_PREFIX}/registry/${card || 'data'}/${root_model_id.value}/${model_version.value}/main`,
      })}
    />
  );
};

export default Registries;
