import { Card, Typography } from '@material-ui/core';
import { Close } from '@material-ui/icons';
import React from 'react';

import useStyles from './styles';

const CardModel = ({ model, onCloseHandler, disabled }) => {
  const classes = useStyles();

  return (
    <Card className={classes.card}>
      <div className={classes.cardContent}>
        <div className={classes.deleteIconContainer}>
          {!disabled && (
            <Close onMouseDown={() => onCloseHandler(model.MODEL_ID)} className={classes.deleteIcon} fontSize="small" />
          )}
        </div>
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
            model.CLASSIFICATORS.filter((c) => c.ARTEFACT_TECH_LABEL === 'business_customer_departament')[0].VALUES[0]
              .ARTEFACT_VALUE
          }
        </Typography>
      </div>
    </Card>
  );
};

export default CardModel;
