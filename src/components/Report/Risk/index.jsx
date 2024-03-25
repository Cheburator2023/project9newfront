import moment from 'moment';
import React, { useState } from 'react';

import { Params } from './Params';

import ButtonLoading from '../../../shared/ButtonLoading';

const ReportItem = ({ onSubmit, reportName, reportLoading }) => {
  const [reportParams, setReportParams] = useState({
    scale_start_date_from: null,
    scale_start_date_to: null,
    scale_end_date_from: null,
    scale_end_date_to: null,
    slice: null,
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
