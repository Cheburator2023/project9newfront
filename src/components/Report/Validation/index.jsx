import moment from 'moment';
import React, { useState } from 'react';

import Params from './Params';

import ButtonLoading from '../../../shared/ButtonLoading';

const ReportItem = ({ onSubmit, reportName, reportLoading }) => {
  const [reportParams, setReportParams] = useState({
    rep_date_from: moment(new Date()).format('YYYY-MM-DD'),
    rep_date_to: moment(new Date()).format('YYYY-MM-DD'),
    status_filter: [],
    product_and_scope_id_filter: [],
    model_type_id_filter: [],
    val_type_filter: [],
    val_results_filter: [],
    active: false,
  });

  return (
    <>
      <Params params={reportParams} onChange={setReportParams} />
      <ButtonLoading
        name="Сгенерировать отчет"
        loading={reportLoading}
        onClick={() => onSubmit(reportName, reportParams)}
      />
    </>
  );
};

export default ReportItem;
