import { Grid, Paper } from '@material-ui/core';
import React, { useEffect, useMemo } from 'react';
import useSWR from 'swr';

import Form from './Form';

import filesUpload from './helpers/filesUpload';
import formMapping from './helpers/formMapping';
import artefactGraphql from './helpers/inputArtefact';
import { modelRiskRecalc } from './helpers/modelRiskRecalc';
import Info from './Info';
import query from './query';
import useStyles from './styles';

import { withFetch } from '../../FetchProvider';
import Modal from '../../Modal';

const TaskModal = ({ open, handleClose, api, graphql, modelId = '' }) => {
  const classes = useStyles();

  useEffect(() => () => handleClose(), []);

  // Get task info
  const vars = useMemo(
    () => ({
      id: open ? open.id : null,
      modelId,
    }),
    [open, modelId],
  );
  const { data, mutate } = useSWR([query.data, vars], { refreshInterval: 0 });

  // Upload
  const uploadFiles = async (files) => {
    const results = [];
    for (const file of files) {
      const alias = data.task.MODEL.MODEL_ALIAS;
      const taskId = open.id;
      const { tech } = file;
      const body = filesUpload(alias, taskId, file.file, tech, file.id);
      const res = await api({ path: '/upload', body });
      results.push(res);
    }
    return results;
  };

  // HandleSave
  const handleTaskAction = (taskAction) => async (values, action, fields) => {
    const files = fields
      .filter((f) => ['file', 'file_link'].includes(f.type) && values[f.id] && values[f.id].type === 'file')
      .map((f) => {
        f.file = values[f.id].content;
        return f;
      });

    // Set status to upload file
    action.setStatus('upload');
    // Upload files
    const uploadStatus = await uploadFiles(files);

    // Save artefacts to DB
    const artefacts = artefactGraphql(fields, values, uploadStatus);

    action.setStatus('save');
    const graphqlOpts = {
      query: taskAction === 'save' ? query.save : query.complete,
      vars: { id: open.id, v: artefacts },
    };
    const graphqlRes = await graphql(graphqlOpts).catch(() => {
      action.setStatus('error');
    });

    if (graphqlRes[taskAction === 'save' ? 'taskSave' : 'taskComplete']) {
      action.setStatus(taskAction === 'save' ? null : 'complete');

      // Update form
      mutate();
    }
  };

  const handleRecalculate = ({ TASK_ID, ARTEFACTS }) => {
    switch (TASK_ID?.toLowerCase()) {
      case 'model_risk_test_val':
      case 'control_check_validation':
      case 'model_risk_test_val_plan':
      case 'control_check_validation_plan':
      case 'control_check_validation_plan_2':
        return modelRiskRecalc(ARTEFACTS);
      default:
    }
  };

  // Loading
  let taskContent = <div className={classes.access}>Loading...</div>;
  if (!data) taskContent = <div className={classes.access}>Loading ...</div>;

  // Access denied
  if (data && !data.task) taskContent = <div className={classes.access}>У вас нет прав на выполнение этой задачи</div>;

  // Task render
  if (data && data.task)
    taskContent = (
      <Grid container spacing={0} classes={{ root: classes.root }}>
        <Grid item lg={5} md={5} sm={12} xs={12}>
          <Info open={open} data={data} mutate={mutate} />
        </Grid>
        <Grid item lg={7} md={7} sm={12} xs={12} classes={{ root: classes.form }}>
          <Form
            {...formMapping(data.task.ARTEFACTS)}
            handleClose={handleClose}
            handleSave={handleTaskAction('save')}
            handleSubmit={handleTaskAction('complete')}
            handleRecalculate={handleRecalculate(data.task)}
            disabled={!!data.task.endTime}
          />
        </Grid>
      </Grid>
    );

  return (
    <Modal open={open} handleClose={handleClose}>
      {open && open.id && <Paper>{taskContent}</Paper>}
    </Modal>
  );
};

export default withFetch((props) => (props.open && props.open.id ? <TaskModal {...props} /> : null));
