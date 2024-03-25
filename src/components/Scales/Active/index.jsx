import { useQuery } from '@apollo/client';
import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';

import { headers } from './constants';
import { GET_RISK_SCALES } from './queries';

import { Table } from '../../../shared/View/Table';
import { SUM_MF_PREFIX } from '../../AppLayout/Layout/constants';

const AllScales = () => {
  const { data } = useQuery(GET_RISK_SCALES);
  const tableRows = useMemo(
    () =>
      data?.riskScales
        .filter(({ RISK_SCALE_IS_ACTIVE_FLG }) => RISK_SCALE_IS_ACTIVE_FLG === '1')
        .map(({ ROOT_RISK_SCALE_ID, RISK_SCALE_NAME, RISK_SCALE_DESC, VERSION, PARENT_SCALE_ID, ARTEFACTS }) => ({
          root_risk_scale_id: {
            value: ROOT_RISK_SCALE_ID,
          },
          risk_scale_name: {
            value: RISK_SCALE_NAME,
          },
          risk_scale_desc: {
            value: RISK_SCALE_DESC,
          },
          start_date: {
            value: ARTEFACTS.map(({ ARTEFACT_ID, VALUES }) =>
              ARTEFACT_ID === 308 ? VALUES[0].ARTEFACT_STRING_VALUE : '',
            ),
          },
          end_date: {
            value: ARTEFACTS.map(({ ARTEFACT_ID, VALUES }) =>
              ARTEFACT_ID === 301 ? VALUES[0].ARTEFACT_STRING_VALUE : '',
            ),
          },
          version: {
            value: VERSION,
          },
          parent_scale: {
            value: Number(PARENT_SCALE_ID) ? (
              <Link to={`${SUM_MF_PREFIX}/scale/element/${PARENT_SCALE_ID}`}>Шкала родитель</Link>
            ) : (
              ''
            ),
          },
        })),
    [data?.riskScales],
  );

  if (!data) return null;

  return (
    <Table
      name="scale"
      headers={headers}
      rows={tableRows}
      sortCol={3}
      rowComponent={({ root_risk_scale_id }) => ({
        component: Link,
        to: `${SUM_MF_PREFIX}/scale/element/${root_risk_scale_id.value}`,
      })}
    />
  );
};

export default AllScales;
