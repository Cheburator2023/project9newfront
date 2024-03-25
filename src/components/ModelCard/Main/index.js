import { Grid } from '@material-ui/core';
import React from 'react';

import Progress from './Progress';

import Card from '../../../shared/View/Card';

import Artefact from '../Artefact';
import Meta from '../Meta';

const filterMain = (item) => item.IS_MAIN_INFO_FLG;

const ModelMain = ({ data, artefacts, id, version, mutate }) => (
  <div>
    <Grid container spacing={4}>
      <Grid item sm={12} md={12} xs={12}>
        <Card header="Жизненный цикл" disableExpand>
          <Progress data={data.INSTANCES} id={id} version={version} />
        </Card>
      </Grid>
      <Grid item sm={12} md={12} xs={12}>
        <Card header="Мета информация">
          <Meta data={data} model={data.MODEL_ID} mutate={mutate} />
        </Card>
      </Grid>
      <Grid item sm={12} md={12} xs={12}>
        <Card header="Основная информация">
          <Artefact
            data={artefacts.filter(filterMain)}
            disableAction
            disableGroups
            model={data.MODEL_ID}
            mutate={mutate}
          />
        </Card>
      </Grid>
    </Grid>
  </div>
);

export default ModelMain;
