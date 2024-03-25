import { Button, CircularProgress, Grid, Paper } from '@material-ui/core';
import { createTheme, MuiThemeProvider, makeStyles } from '@material-ui/core/styles';
import { useState, useMemo } from 'react';

import query from './query';

import { withFetch } from '../../../../shared/FetchProvider';
import Dropdown from '../../../../shared/Form/Input/Dropdown';
import Modal from '../../../../shared/Modal';

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(4),
    width: 500,
  },
  btn: {
    marginLeft: theme.spacing(2),
  },
}));

const theme = createTheme({
  overrides: {
    MuiMenuItem: {
      root: {
        whiteSpace: 'normal',
      },
    },
    MuiPaper: {
      root: {
        width: 'calc(500px - 32px * 2)',
      },
    },
  },
});

const TaskAssignmentModal = ({ open, handleClose, handleCloseWithUpdate, graphql, tasks, user }) => {
  const classes = useStyles();
  const [loading, setLoading] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const handleAssignment = async () => {
    if (!selectedTask) return;

    const vars = {
      id: selectedTask,
      assignee: '',
      newAssignee: {
        username: user.username,
        group: user.role,
      },
    };

    setLoading(true);

    let response;
    try {
      response = await graphql({
        query,
        vars,
      });
    } catch (err) {
      console.log(err);
    }

    setLoading(false);

    if (response?.taskAssigned) {
      handleCloseWithUpdate();
    } else {
      handleClose();
    }
  };

  useMemo(() => setSelectedTask(tasks.length === 1 ? tasks[0].id : null), [tasks]);

  return (
    <Modal open={Boolean(open)} handleClose={handleClose}>
      <Paper className={classes.root}>
        <div style={{ marginBottom: 16 }}>
          <MuiThemeProvider theme={theme}>
            <Dropdown
              id="role"
              label="Выберите задачу"
              onChange={(e) => setSelectedTask(e.target.value)}
              value={selectedTask}
              values={tasks.map((item) => ({
                label: item.TASK_NAME,
                value: item.id,
              }))}
            />
          </MuiThemeProvider>
        </div>
        <Grid container justifyContent="space-between">
          <Button
            variant="outlined"
            onClick={handleAssignment}
            startIcon={loading && <CircularProgress size={20} />}
            disabled={Boolean(loading)}
          >
            Назначить задачу
          </Button>
          <Button className={classes.btn} variant="contained" color="secondary" onClick={handleClose}>
            Закрыть
          </Button>
        </Grid>
      </Paper>
    </Modal>
  );
};

export default withFetch(TaskAssignmentModal);
