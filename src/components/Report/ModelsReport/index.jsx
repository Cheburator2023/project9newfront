import React, { useState } from 'react';

import { Params } from './Params';

import ButtonLoading from '../../../shared/ButtonLoading';

const ReportItem = ({ reportName, onSubmit, reportLoading }) => {
  const [reportParams, setReportParams] = useState({
    model_tmpl: '',
    cust_tmpl: [],
    model_priority_template: [],
    model_type_id_filter: [],
    company_group_id_filter: [],
    product_and_scope_id_filter: [],
    model_departments: [],
    model_developing_reasons: [],
    includes_auto_ml_models: '0',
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
