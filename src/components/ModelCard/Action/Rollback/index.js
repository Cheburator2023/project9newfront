import { useState, useCallback, useContext, useEffect } from 'react';

import { rollbackStatuses } from './constants';
import Diagram from './Diagram';
import mutation from './rollback-mutation';
import { RollbackControlPanel } from './RollbackControlPanel';

import useStyles from './styles';

import { withFetch } from '../../../../shared/FetchProvider';
import Card from '../../../../shared/View/Card';

import { ModelCardContext } from '../../ModelCardContext';

const Rollback = ({ instance, graphql, handleClose }) => {
  const classes = useStyles();
  const { rollbackTree, setRollbackTree, toggleRollbackStatus } = useContext(ModelCardContext);

  const [activeInstance, setActiveInstance] = useState(instance);
  const [status, setStatus] = useState(rollbackStatuses.disabled);

  useEffect(() => {
    setRollbackTree([]);
  }, []);

  const filterInstance = (filterId) => (item) => item.processInstanceId !== filterId;

  const handleChange = useCallback(
    (d) => {
      const { processInstanceId, calledProcessInstanceId } = d;

      setActiveInstance({
        BPMN_INSTANCE_ID: calledProcessInstanceId,
      });

      setRollbackTree([...rollbackTree.filter(filterInstance(processInstanceId)), d]);

      if (status !== rollbackStatuses.active) {
        setStatus(rollbackStatuses.active);
      }
    },
    [rollbackTree, setRollbackTree, status],
  );

  const handleSetOpen = useCallback(
    (d) => {
      const { processInstanceId } = d;
      setRollbackTree([...rollbackTree.filter(filterInstance(processInstanceId)), d]);
    },
    [rollbackTree, setRollbackTree],
  );

  const handleRemove = useCallback(
    (d) => {
      const index = rollbackTree.findIndex((item) => item === d);
      const newRollbackTree = rollbackTree.filter((_, i) => i < index);

      setRollbackTree(newRollbackTree);
      const newActiveInstace = newRollbackTree[newRollbackTree.length - 1];

      setActiveInstance({
        BPMN_INSTANCE_ID: newActiveInstace ? newActiveInstace.calledProcessInstanceId : instance.BPMN_INSTANCE_ID,
      });

      if (!newRollbackTree.length) {
        setStatus(rollbackStatuses.disabled);
      }
    },
    [instance.BPMN_INSTANCE_ID, rollbackTree, setRollbackTree],
  );

  const handleRollback = useCallback(async () => {
    setStatus(rollbackStatuses.inProgress);

    await graphql({
      query: mutation,
      vars: { activity: rollbackTree },
    });

    setStatus(rollbackStatuses.finished);
    setRollbackTree(rollbackTree);
    toggleRollbackStatus();
  }, [graphql, rollbackTree, setRollbackTree, toggleRollbackStatus]);

  return (
    <Card header="Откат модели" disableExpand>
      <div style={{ width: `calc(100vw - 100px)`, display: 'flex' }}>
        <div className={classes.diagram}>
          <Diagram handleChange={handleChange} setOpen={handleSetOpen} instance={activeInstance} />
        </div>
        <div className={classes.info}>
          <RollbackControlPanel
            status={status}
            rollbackTree={rollbackTree}
            handleClose={handleClose}
            handleRemove={handleRemove}
            handleRollback={handleRollback}
          />
        </div>
      </div>
    </Card>
  );
};

export default withFetch(Rollback);
