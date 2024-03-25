import { Grid, Paper, Typography } from '@material-ui/core';
import * as colors from '@material-ui/core/colors';
import { useMemo } from 'react';
import { Pie } from 'react-chartjs-2';
import useSWR from 'swr';

import query from './query';

import t from '../../utils/translator/translatorFunc';

const colorKeys = Object.keys(colors).filter((color) => colors[color][50]);

const Stats = () => {
  const { data, error } = useSWR([query('model')]);

  const pieChartData = useMemo(() => (data && data.stats ? data.stats.map((d) => d.VALUE) : []), [data]);

  const pieChartLabels = useMemo(
    () => (data && data.stats ? data.stats.map((d) => t(`bpmn.steps.${d.LABEL}`)) : []),
    [data],
  );

  if (!data)
    return (
      <Grid item sm={6}>
        Loading ...
      </Grid>
    );

  return (
    <Grid item sm={6} xs={12}>
      <Paper style={{ padding: '16px 4px' }}>
        <Typography variant="body1" style={{ padding: '0px 16px 8px 16px' }} gutterBottom component="div">
          Распределение моделей по шагам бизнес процесса
        </Typography>
        <Pie
          data={{
            labels: pieChartLabels,
            datasets: [
              {
                data: pieChartData,
                backgroundColor: pieChartData.map((d, i) => {
                  const index = i % colorKeys.length;
                  const value = Math.floor(i / colorKeys.length);
                  return colors[colorKeys[index]][700 - value * 100];
                }),
              },
            ],
          }}
        />
      </Paper>
    </Grid>
  );
};

export default Stats;
