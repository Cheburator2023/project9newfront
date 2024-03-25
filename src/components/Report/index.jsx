import { Tabs, Tab, Box, Typography } from '@material-ui/core';
import { makeStyles, withStyles } from '@material-ui/core/styles';
import React, { useState, useMemo, useContext } from 'react';

import 'react-datepicker/dist/react-datepicker.css';

// import { reports } from './config';
import Assignments from './Assignments';
import { getReportFileName } from './helpers';
import ModelRisk from './ModelRisk';
import ModelsByMipm from './ModelsByMipm';
import ModelsReport from './ModelsReport';
import Rate from './Rate';
import Risk from './Risk';
import UsersActiveTasks from './UsersActiveTasks';
import Validation from './Validation';

import { withFetch } from '../../shared/FetchProvider';

import { UserContext } from '../AppLayout/Layout/UserContext';

const reports = [
  {
    ReportComponent: ModelsReport,
    reportName: 'models',
    label: 'Модели',
  },
  {
    ReportComponent: ModelsByMipm,
    reportName: 'modelsByMipm',
    label: 'Количество моделей по бизнес заказчикам',
  },
  {
    ReportComponent: Validation,
    reportName: 'validation',
    label: 'Валидация',
  },
  {
    ReportComponent: Rate,
    reportName: 'rate_system',
    label: 'Рейтинговые системы',
  },
  {
    ReportComponent: Risk,
    reportName: 'risk_scale',
    label: 'Риск шкалы',
  },
  {
    ReportComponent: Assignments,
    reportName: 'assignment',
    label: 'Поручения',
  },
  {
    ReportComponent: ModelRisk,
    reportName: 'model_risk',
    allow: ['validator'],
    label: 'Модельный риск',
  },
  {
    ReportComponent: UsersActiveTasks,
    reportName: 'usersActiveTasks',
    label: 'Активные задачи пользователей',
  },
];

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    display: 'flex',
    height: '100%',
  },
  tabPanel: {
    backgroundColor: theme.palette.background.paper,
    maxWidth: '750px',
    boxShadow: theme.shadows[2],
    borderRadius: 4,
    height: 'fit-content',
  },
  heading: {
    fontSize: '20px',
    marginBottom: '40px',
  },
}));

const TabPanel = ({ children, value, index, ...other }) => (
  <div
    role="tabpanel"
    hidden={value !== index}
    id={`vertical-tabpanel-${index}`}
    aria-labelledby={`vertical-tab-${index}`}
    {...other}
  >
    {value === index && (
      <Box p={3}>
        <Typography>{children}</Typography>
      </Box>
    )}
  </div>
);

const StyledTabs = withStyles({
  root: {
    maxWidth: '350px',
    minWidth: '130px',
    textAlign: 'left',
  },
  indicator: {
    display: 'none',
  },
})((props) => <Tabs {...props} />);

const StyledTab = withStyles((theme) => ({
  root: {
    display: 'flex',
    textTransform: 'none',
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: theme.typography.pxToRem(17),
    marginRight: theme.spacing(3),
    '&:focus': {
      opacity: 1,
    },
    maxWidth: '100%',
  },
  wrapper: {
    alignItems: 'start',
    textAlign: 'left',
  },
}))((props) => <Tab disableRipple {...props} />);

const Report = ({ api }) => {
  const classes = useStyles();
  const [selectedTab, setSelectedTab] = useState(0);

  const [reportLoading, setReportLoading] = useState(false);

  const user = useContext(UserContext);

  const handleSubmitReport = (reportName, params) => {
    setReportLoading(true);
    api({
      path: '/report',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ report: reportName, params }),
      json: true,
    })
      .then((data) => data.blob())
      .then((data) => {
        const csvURL = window.URL.createObjectURL(data);
        const tempLink = document.createElement('a');
        const fileName = getReportFileName(reportName);

        tempLink.href = csvURL;
        tempLink.setAttribute('download', fileName);
        tempLink.click();
        tempLink.remove();

        setReportLoading(false);
      });
  };

  const reportItems = useMemo(
    () =>
      user.groups &&
      reports.filter((rep) => {
        let check = true;
        if (rep.allow) {
          check = rep.allow.some((g) => user.groups.includes(g));
        }
        if (rep.disable) {
          check = check && !rep.disable.some((g) => user.groups.includes(g));
        }

        return check;
      }),
    [user.groups],
  );

  if (!reportItems?.length) {
    return null;
  }

  return (
    <div className={classes.root}>
      <StyledTabs
        orientation="vertical"
        variant="standart"
        value={selectedTab}
        onChange={(_, newSelectedTab) => setSelectedTab(newSelectedTab)}
      >
        {reportItems.map(({ reportName, label }) => (
          <StyledTab classsName={classes.tab} key={reportName} label={label} />
        ))}
      </StyledTabs>
      {reportItems.map(({ componentName, reportName, label, ReportComponent }, index) => (
        <TabPanel value={selectedTab} key={reportName} index={index} className={classes.tabPanel}>
          <Typography className={classes.heading}>{label}</Typography>
          <ReportComponent
            key={componentName}
            reportName={reportName}
            reportLoading={reportLoading}
            onSubmit={handleSubmitReport}
          />
        </TabPanel>
      ))}
    </div>
  );
};

export default withFetch(Report);
