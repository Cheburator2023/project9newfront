import { useQuery } from '@apollo/client';
import { Paper, Breadcrumbs, Typography, CircularProgress } from '@material-ui/core';
import { useState, useEffect, useContext } from 'react';

import { GET_BPMN } from './queries';
import useStyles from './styles';
import { TasksOperationsLogs } from './TasksOperationsLogs';

import Bpmn from '../../../shared/Charts/Bpmn/Viewer';
import TaskModal from '../../../shared/Form/Task';
import t from '../../../utils/translator/translatorFunc';

import { ModelCardContext } from '../ModelCardContext';

const Home = ({ model, instance, mutate }) => {
  const classes = useStyles();
  const { rollbackTree, isRollbackSubmitted, toggleRollbackStatus } = useContext(ModelCardContext);
  // Current choouse instance
  const [currentInstance, setCurrentInstance] = useState(instance);

  // Task open
  const [open, setOpen] = useState(null);

  // History of instances
  const prev = [currentInstance];
  if (currentInstance.BPMN_INSTANCE_ID !== model)
    prev.unshift({
      BPMN_KEY_DESC: 'main',
      BPMN_INSTANCE_ID: model,
    });
  const [prevInstances, setPrevInstances] = useState(prev);

  useEffect(() => {
    if (isRollbackSubmitted) {
      setCurrentInstance(prevInstances[0]);
      setPrevInstances([prevInstances[0]]);

      toggleRollbackStatus();
    }
  }, [currentInstance, instance, isRollbackSubmitted, prevInstances, rollbackTree, toggleRollbackStatus]);

  const handleHeaderClick = (item) => {
    const index = prevInstances.findIndex((prevInst) => prevInst.BPMN_INSTANCE_ID === item.BPMN_INSTANCE_ID);
    const newPrevInstance = prevInstances.filter((v, i) => i <= index);
    setCurrentInstance(prevInstances[index]);
    setPrevInstances(newPrevInstance);
  };

  const handleDiagramClick = (item) => {
    const newInstance = {
      BPMN_INSTANCE_ID: item.id,
      name: item.name,
    };
    const newPrevInstance = prevInstances.concat(newInstance);
    setPrevInstances(newPrevInstance);
    setCurrentInstance(newInstance);
  };

  const { data } = useQuery(GET_BPMN, {
    variables: { id: currentInstance.BPMN_INSTANCE_ID },
    pollInterval: 10000,
  });

  return (
    <>
      <Paper className={classes.root}>
        <TaskModal
          open={open}
          handleClose={() => {
            setOpen(null);
            mutate();
          }}
          modelId={model}
        />
        <div className={classes.header}>
          <Breadcrumbs>
            {prevInstances.map((item) => (
              <Typography key={item.BPMN_INSTANCE_ID} onClick={() => handleHeaderClick(item)}>
                {item.name || t(`bpmn.steps.${item.BPMN_KEY_DESC}`)}
              </Typography>
            ))}
          </Breadcrumbs>
        </div>
        {data ? (
          <Bpmn
            {...data.bpmn}
            handleChange={(d) => {
              handleDiagramClick(d);
            }}
            setOpen={(d) => {
              console.log(d.taskId);
              setOpen({ id: d.taskId });
            }}
          />
        ) : (
          <div className={classes.loading}>
            <CircularProgress />
          </div>
        )}
      </Paper>
      <TasksOperationsLogs bpmnData={data?.bpmn} modelId={model} />
    </>
  );
};

export default Home;
