import moment from 'moment';
import React, { useState } from 'react';

import Params from './Params';

import ButtonLoading from '../../../shared/ButtonLoading';

const ModelRisk = ({ onSubmit, reportName, reportLoading }) => {
  const [reportParams, setReportParams] = useState({
    mr_sign_ek_filter: [],
    model_segment_valid_template: '',
    mr_rate_segment_from: null,
    mr_rate_segment_to: null,
    VALIDATION_RESULT_filter: [],
    mr_ratio_k_final_obsolescence_from: null,
    mr_ratio_k_final_obsolescence_to: null,
    date_KUORR_from: null,
    date_KUORR_to: null,
    company_group_id_filter: [],
    SIGN_ADJACENCY_filter: [],
    model_type_id_filter: [],
    root_model_id_filter: [],
    model_tmpl: '',
    slice: moment().format('YYYY-MM-DD'),
    status_filter: [],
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

export default ModelRisk;

