import React, { useState } from 'react';

import Params from './Params';

import ButtonLoading from '../../../shared/ButtonLoading';

const ReportItem = ({ onSubmit, reportName, reportLoading }) => {
  const [reportParams, setReportParams] = useState({
    all: true,
    list: [],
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
