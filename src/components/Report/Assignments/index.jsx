import React, { useState } from 'react';

import Params from './Params';

import ButtonLoading from '../../../shared/ButtonLoading';

const ReportItem = ({ onSubmit, reportLoading, reportName }) => {
  const [reportParams, setReportParams] = useState({
    assignment_protocol_details: [],
    assignment_uo_name: [],
    assignment_uo_question: [],
    assignment_department: [],
    assignment_contractor: [],
    model: [],
    assignment_model_risk: [],
    assignment_risk_type: [],
    status: [],
    assignment_date_fltr_from: null,
    assignment_date_fltr_to: null,
    initial_end_date_fltr_from: null,
    initial_end_date_fltr_to: null,
    actual_end_date_fltr_from: null,
    actual_end_date_fltr_to: null,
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
