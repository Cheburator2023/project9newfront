import { Grid, Paper, Typography } from '@material-ui/core';
import { useMemo } from 'react';
import { HorizontalBar } from 'react-chartjs-2';
import useSWR from 'swr';

import query from './query';

import t from '../../utils/translator/translatorFunc';

const options = {
  scales: {
    xAxes: [
      {
        ticks: {
          beginAtZero: true,
        },
      },
    ],
  },
};

const Stats = () => {
  const { data, error } = useSWR([query('task')]);

  const barData = useMemo(() => (data && data.stats ? data.stats.map((d) => d.VALUE) : []), [data]);

  const barLabels = useMemo(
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
          Распределение задач по шагам бизнес процесса
        </Typography>
        <HorizontalBar
          data={{
            labels: barLabels,
            datasets: [
              {
                label: 'Распределение задач по шагам бизнес процесса',
                data: barData,
                backgroundColor: 'rgba(0,180,80,0.7)',
              },
            ],
          }}
          options={options}
        />
      </Paper>
    </Grid>
  );
};

export default Stats;
