import { Box, CircularProgress } from '@material-ui/core';
import React from 'react';
import useSWR from 'swr';

import query from './rollback-query';

import Bpmn from '../../../../shared/Charts/Bpmn/Rollback';

const Diagram = ({ handleChange, setOpen, instance }) => {
  const vars = React.useMemo(() => ({ id: instance.BPMN_INSTANCE_ID }), [instance]);
  const { data, error } = useSWR([query, vars]);

  if (!data) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: 700,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return <Bpmn {...data.bpmn} bpmnId="bpmn-roolback" handleChange={handleChange} setOpen={setOpen} />;
};

export default Diagram;
