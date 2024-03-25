import moment from 'moment';

import { reports } from './config';

const getReportFileName = (reportName) => {
  const formatDateNow = moment(new Date()).format('YYYY-MM-DD');

  const reportItem = reports.find((report) => report.reportName === reportName);

  if (reportItem?.label) {
    return `Отчёт ${reportItem.label} ${formatDateNow}`;
  }

  return 'report.xlsx';
};

export { getReportFileName };
