import { Card, Typography } from '@material-ui/core';
import { Close } from '@material-ui/icons';
import React, { useMemo } from 'react';
import useSWR from 'swr';

import query from './query';
import useStyles from './styles';

const CardModel = ({ model, onCloseHandler, disabled = true }) => {
  const classes = useStyles();
  const { ROOT_MODEL_ID, MODEL_ID, MODEL_VERSION, STATUS, MODEL_NAME, MODEL_ALIAS } = model;

  const vars = useMemo(
    () => ({
      id: ROOT_MODEL_ID,
      version: MODEL_VERSION,
      type: ['initialization', 'model'],
    }),
    [model],
  );

  const { data } = useSWR([query, vars]);

  if (!data) {
    return <div>Loading...</div>;
  }

  return (
    <Card className={classes.card}>
      <div className={classes.cardContent}>
        <div className={classes.deleteIconContainer}>
          {!disabled && (
            <Close onMouseDown={() => onCloseHandler(MODEL_ID)} className={classes.deleteIcon} fontSize="small" />
          )}
        </div>
        <a
          href={`/model/${ROOT_MODEL_ID}/${MODEL_VERSION}`}
          target="_blank"
          style={{ color: '#ffff', textDecoration: 'none' }}
          rel="noreferrer"
        >
          <Typography variant="body1">{MODEL_NAME}</Typography>
        </a>
        <Typography variant="caption" className={classes.opacity}>
          {MODEL_ALIAS}
        </Typography>
        <div className={classes.grow} />

        <Typography variant="body2">{ STATUS }</Typography>
        <Typography variant="caption" className={classes.opacity}>
          {
            data.card.CLASSIFICATORS.filter((c) => c.ARTEFACT_LABEL === 'Подразделение-заказчик')[0]?.VALUES[0]
              .ARTEFACT_VALUE
          }
        </Typography>
      </div>
    </Card>
  );
};

export default CardModel;
