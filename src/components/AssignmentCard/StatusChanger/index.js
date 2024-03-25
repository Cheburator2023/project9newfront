import { Button, makeStyles, Paper, Typography } from '@material-ui/core';
import React, { useMemo, useEffect } from 'react';

import useSWR from 'swr';

import query from './query';

import { withFetch } from '../../../shared/FetchProvider';
import Loader from '../../../shared/Loader';
import Modal from '../../../shared/Modal';

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    minWidth: 350,
    padding: theme.spacing(2, 4, 4, 3),
  },
  btns: {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
  },
}));

const StatusChanger = ({ handleClose, newStatus, rootId, handleSuccessStatusChange }) => {
  const classes = useStyles();

  const vars = useMemo(
    () => ({
      newStatus,
      rootId,
    }),
    [rootId, newStatus],
  );

  const { data, error, mutate } = useSWR([query, vars]);

  useEffect(() => data?.updateStatus && handleSuccessStatusChange(), [data, handleSuccessStatusChange]);

  return (
    <>
      <Loader open={!data?.updateStatus && !error} nessage="Смена статуса..." handleClose={handleClose} />
      <Modal open={error} handleClose={handleClose}>
        <Paper>
          <div className={classes.root}>
            <Typography gutterBottom>Ошибка смены статуса</Typography>
            <div className={classes.btns}>
              <Button variant="contained" color="primary" onClick={mutate}>
                Повторить запрос
              </Button>
              <Button variant="contained" color="secondary" onClick={handleClose}>
                Закрыть
              </Button>
            </div>
          </div>
        </Paper>
      </Modal>
    </>
  );
};

export default withFetch((props) => props.open && <StatusChanger {...props} />);
