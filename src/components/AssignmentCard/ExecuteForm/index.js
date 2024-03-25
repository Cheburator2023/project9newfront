import { Grid, Paper } from '@material-ui/core';
import React, { useMemo, useState } from 'react';
import useSWR from 'swr';

import Form from './Form';
import formMapping from './formMapping';
import Info from './Info';
import query from './query';
import useStyles from './styles';

import { withFetch } from '../../../shared/FetchProvider';
import Loader from '../../../shared/Loader';
import Modal from '../../../shared/Modal';
import inputArtefact from '../helpers/inputArtefact';
import mapAssignmentArtefactToInput from '../helpers/mapAssignmentArtefactToInput';
import uploadFiles from '../helpers/uploadFiles';

const ExecuteForm = ({
  open,
  handleClose,
  assignment,
  models,
  graphql,
  api,
  handleSuccessExecute,
  handleSuccessSave,
}) => {
  const classes = useStyles();
  const [uploading, setUploading] = useState(false);
  const [fullExecute, setFullExecute] = useState(false);

  const vars = useMemo(
    () => ({
      taskId: 'assignment_complete_mock',
    }),
    [],
  );

  const { data, error } = useSWR([query.data, vars]);

  const handleComplete = async (values, action, fields) => {
    setUploading(true);
    action.setStatus('save');

    const files = fields
      .filter((f) => ['file', 'file_link'].includes(f.type) && values[f.id] && values[f.id].type === 'file')
      .map((f) => {
        f.file = values[f.id].content;
        return f;
      });

    const artefacts = inputArtefact(
      fields.filter((f) => f.type !== 'file' || values[f.id]?.type === 'value' || !values[f.id]),
      values,
      files,
    );

    artefacts.push(
      // eslint-disable-next-line no-prototype-builtins
      ...assignment.ARTEFACTS.filter((a) => !values.hasOwnProperty(`artefact-${a.ARTEFACT_ID}`)).reduce(
        (acc, a) => [...acc, ...mapAssignmentArtefactToInput(a)],
        [],
      ),
    );

    const modelsIds = models.map((c) => c.MODEL_ID);

    try {
      const editOpts = {
        query: query.edit,
        vars: { artefacts, rootId: assignment.ROOT_ASSIGNMENT_ID, models: modelsIds },
      };

      const { editAssignment } = await graphql(editOpts);

      action.setStatus('upload');
      const uploadStatus = await uploadFiles(files, api, assignment.ROOT_ASSIGNMENT_ID);

      const status = fullExecute ? 'На согласовании' : 'Выполнено частично';
      const statusOpts = {
        query: query.complete,
        vars: { status, rootId: assignment.ROOT_ASSIGNMENT_ID },
      };
      const res = await graphql(statusOpts);

      if (editAssignment && res) {
        action.setStatus('complete');
        handleSuccessExecute(editAssignment);
      }
    } catch (e) {
      console.log(e);
      action.setStatus('error');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (values, action, fields) => {
    setUploading(true);
    action.setStatus('save');

    const files = fields
      .filter((f) => ['file', 'file_link'].includes(f.type) && values[f.id] && values[f.id].type === 'file')
      .map((f) => {
        f.file = values[f.id].content;
        return f;
      });

    const artefacts = inputArtefact(
      fields.filter((f) => f.type !== 'file' || values[f.id]?.type === 'value' || !values[f.id]),
      values,
    );

    try {
      const results = [];
      for (const artefact of artefacts) {
        const { ARTEFACT_ID, ARTEFACT_VALUE_ID, ARTEFACT_STRING_VALUE, ARTEFACT_ORIGINAL_VALUE } = artefact;
        const graphqlOpts = {
          query: query.save,
          vars: {
            assignmentId: assignment.ID,
            ARTEFACT_ID,
            ARTEFACT_VALUE_ID,
            ARTEFACT_STRING_VALUE,
            ARTEFACT_ORIGINAL_VALUE,
          },
        };
        const res = await graphql(graphqlOpts);
        results.push(res);
      }

      if (results.some((r) => !r)) throw new Error('some artefacts did not saved');

      action.setStatus('upload');
      const uploadStatus = await uploadFiles(files, api, assignment.ROOT_ASSIGNMENT_ID, true);

      if (uploadStatus) {
        action.setStatus(null);
        handleSuccessSave();
      }
    } catch (e) {
      console.log(e);
      action.setStatus('error');
    } finally {
      setUploading(false);
    }
  };

  if (!data) return <Loader open handleClose={handleClose} message="Loading..." />;

  return (
    <Modal open={open} handleClose={handleClose} disableEscape={uploading}>
      <Paper>
        <Grid container spacing={0} classes={{ root: classes.root }}>
          <Grid item lg={5} md={5} sm={12} xs={12}>
            <Info data={assignment} />
          </Grid>
          <Grid item lg={7} md={7} sm={12} xs={12} classes={{ root: classes.form }}>
            <Form
              {...formMapping(data.inputArtefacts, assignment)}
              handleClose={handleClose}
              handleSave={handleSave}
              handleSubmit={handleComplete}
              handleFullExecute={() => setFullExecute(true)}
              disabled={uploading}
            />
          </Grid>
        </Grid>
      </Paper>
    </Modal>
  );
};

export default withFetch((props) => props.open && <ExecuteForm {...props} />);
