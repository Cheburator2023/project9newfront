import { Grid } from '@material-ui/core';
import React from 'react';

import Model from './Model';
import Task from './Task';

const Dashboard = () => (
  <Grid className="dashboard__grid" container spacing={4} alignItems="stretch">
    <Model />
    <Task />
  </Grid>
);

export default Dashboard;
