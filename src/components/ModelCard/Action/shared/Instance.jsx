import { useQuery } from '@apollo/client';
import React, { useState } from 'react';

import Bpmn from '../../../../shared/Charts/Bpmn/Viewer';
import TaskModal from '../../../../shared/Form/Task';
import Card from '../../../../shared/View/Card';

import { GET_BPMN } from '../queries';

export const Instance = ({ inst, onClose, header }) => {
  const [open, setOpen] = useState(null);

  const {
    data,
    loading,
    refetch: refetchBpmn,
  } = useQuery(GET_BPMN, {
    variables: { id: inst },
  });

  if (loading) {
    return <div>Загрузка ...</div>;
  }

  return (
    <div>
      <Card disableClose={false} onClose={onClose} header={header}>
        <div style={{ width: `calc(100vw - 100px)`, display: 'flex' }}>
          <div style={{ width: '100%' }}>
            <Bpmn
              {...data?.bpmn}
              bpmnId="bpmn-cancel"
              setOpen={(d) => {
                setOpen({ id: d?.taskId });
              }}
            />
          </div>
        </div>
      </Card>
      <TaskModal
        open={open}
        handleClose={() => {
          setOpen(null);
          refetchBpmn();
        }}
      />
    </div>
  );
};

