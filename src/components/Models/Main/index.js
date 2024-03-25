import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import useSWR from 'swr';

import { filterByClassificators } from './helpers';
import { classificatorMapping, headers } from './mapping';
import query from './query';

import queryClassificators from './query-classificators';

import Filter from '../../../shared/Filters';

import { Table } from '../../../shared/View/Table';

import { SUM_MF_PREFIX } from '../../AppLayout/Layout/constants';

const Home = () => {
  const [openFilter, setOpenFilter] = useState(null);
  const [chosenFilters, setChosenFilters] = useState({});

  const { filter } = useParams();

  const vars = useMemo(
    () => ({
      card: 'initialization',
      active: filter !== 'history',
    }),
    [filter],
  );

  const isChosenFilters = Object.keys(chosenFilters).length;

  const { data } = useSWR([isChosenFilters ? queryClassificators : query, vars], {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  });

  const tableRows = useMemo(() => {
    if (data?.cards) {
      return data.cards
        .filter(({ CLASSIFICATORS }) => filterByClassificators(CLASSIFICATORS, chosenFilters))
        .map((card) => ({
          model_alias: {
            value: card.MODEL_ALIAS,
          },
          model_name: {
            value: card.MODEL_NAME,
          },
          model_desc: {
            value: card.MODEL_DESC,
          },
          business_status: {
            value: card.BUSINESS_STATUS,
          },
          automl_flg: {
            value: card.AUTOML_FLG,
          },
          create_date: {
            value: card.CREATE_DATE.timestampt,
            displayValue: card.CREATE_DATE.dateFormatted,
          },
          root_model_id: {
            value: card.ROOT_MODEL_ID,
          },
          model_version: {
            value: card.MODEL_VERSION,
          },
        }));
    }
  }, [data, chosenFilters]);

  const classificators = useMemo(() => {
    if (data?.classificators) {
      return data.classificators.map(classificatorMapping);
    }
  }, [data]);

  if (!data) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <Filter
        open={openFilter}
        handleClose={() => setOpenFilter(null)}
        data={classificators}
        chosenFilters={chosenFilters}
        setChosenFilters={setChosenFilters}
      />
      <Table
        name="model"
        headers={headers}
        rows={tableRows}
        rowsPerPageDefault={50}
        sortCol={5}
        sortDirection="desc"
        enableFilter
        filterAction={() => setOpenFilter(true)}
        rowComponent={({ root_model_id, model_version }) => ({
          component: Link,
          to: `${SUM_MF_PREFIX}/model/${root_model_id.value}/${model_version.value}/main`,
        })}
      />
    </div>
  );
};

export default Home;
