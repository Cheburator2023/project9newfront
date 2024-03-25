import {
  Button,
  ListItemText,
  LinearProgress,
  Typography,
  StepConnector,
  Stepper,
  Step,
  StepLabel,
  StepContent,
} from '@material-ui/core';
import React, { useMemo } from 'react';

import { rollbackStatuses } from './constants';

import useStyles from './styles';

function RollbackControlPanel({ status, rollbackTree, handleClose, handleRemove, handleRollback }) {
  const classes = useStyles();

  const rollbackTreeLastIndex = useMemo(() => (rollbackTree ? rollbackTree.length - 1 : 0), [rollbackTree]);

  switch (status) {
    case rollbackStatuses.finished:
      return (
        <>
          <ListItemText
            primary="Откат модели выполнен успешно!"
            secondary={`Текущая задача - ${rollbackTree[rollbackTreeLastIndex].activityName}`}
            classes={{ root: classes.rollbackLabel }}
          />
          <Button
            color="primary"
            variant="contained"
            onClick={handleClose}
            classes={{ root: classes.buttonRollback }}
            sx={{ mt: 1, mr: 1 }}
          >
            Вернуться к модели
          </Button>
        </>
      );
    case rollbackStatuses.inProgress:
      return (
        <>
          <Typography classes={{ root: classes.rollbackLabel }}>Выполнятеся откат модели...</Typography>
          <LinearProgress />
        </>
      );
    default:
      return (
        <>
          <ListItemText
            primary="Путь до откатываемой задачи"
            secondary={status === rollbackStatuses.disabled && 'Чтобы выбрать задачу, кликните на неё в схеме'}
            classes={{ root: classes.rollbackLabel }}
          />
          <Stepper
            classes={{ root: classes.stepper }}
            connector={<StepConnector classes={{ root: classes.stepConnector }} />}
            activeStep={rollbackTreeLastIndex}
            nonLinear
            orientation="vertical"
          >
            {rollbackTree.map((step, index) => (
              <Step key={step.id}>
                <StepLabel>{step.activityName}</StepLabel>
                {index === rollbackTreeLastIndex ? (
                  <StepContent classes={{ root: classes.stepContent }}>
                    <Button
                      color="primary"
                      variant="contained"
                      onClick={handleRollback}
                      classes={{ root: classes.buttonRollback }}
                      sx={{ mt: 1, mr: 1 }}
                    >
                      Откатить
                    </Button>
                    <Button onClick={() => handleRemove(step)} sx={{ mt: 1, mr: 1 }}>
                      Убрать задачу
                    </Button>
                  </StepContent>
                ) : null}
              </Step>
            ))}
          </Stepper>
        </>
      );
  }
}

export { RollbackControlPanel };
