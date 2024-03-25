import { Card, Typography } from '@material-ui/core';
import React from 'react';

import useStyles from './styles';

const CardModel = ({ model }) => {
  const classes = useStyles();

  return (
    <Card className={classes.card}>
      <div className={classes.cardContent}>
        <a
          href={`/model/${model.ROOT_MODEL_ID}/${model.MODEL_VERSION}`}
          target="_blank"
          style={{ color: '#ffff', textDecoration: 'none' }}
          rel="noreferrer"
        >
          <Typography variant="body1">{model.MODEL_NAME}</Typography>
        </a>
        <Typography variant="caption" className={classes.opacity}>
          {model.MODEL_ALIAS}
        </Typography>
        <div className={classes.grow} />

        <Typography variant="body2">{model.STATUS}</Typography>
        <Typography variant="caption" className={classes.opacity}>
          {
            model.CLASSIFICATORS.filter(
              (c) => c.ARTEFACT_LABEL === 'Подразделение бизнес-заказчика / Вадельца модели',
            )[0].VALUES[0].ARTEFACT_VALUE
          }
        </Typography>
      </div>
    </Card>
  );
};

export default CardModel;

