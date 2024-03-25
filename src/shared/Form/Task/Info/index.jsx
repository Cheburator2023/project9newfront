import {
  Paper,
  List,
  ListItem,
  ListItemText,
  ListSubheader,
  Divider,
  Button,
  ListItemIcon,
  Typography,
} from '@material-ui/core';
import { Edit, Link as LinkIcon } from '@material-ui/icons';
import React, { useState, useContext } from 'react';

import { Link } from 'react-router-dom';

import assigneeQuery from './assignee';
import useStyles from './styles';

import { TaskOperations } from './TaskOperations';

import { UserContext } from '../../../../components/AppLayout/Layout/UserContext';

import t from '../../../../utils/translator/translatorFunc';
import { withFetch } from '../../../FetchProvider';
import Modal from '../../../Modal';

// TODO: move operations in one group (taskOperations)
const taskInfo = ['TASK_NAME', 'TASK_DESC', 'assignee'];
const modelInfo = ['model_alias', 'model_name', 'model_desc', 'model_id'];

const TaskModal = ({ open, graphql, data, mutate }) => {
  const classes = useStyles();
  const user = useContext(UserContext);
  const [openModal, setOpenModal] = useState(null);

  const { MODEL, operations } = data.task;

  const handleAssignee = async (status) => {
    setOpenModal(null);
    const assigneeVars = {
      id: open.id,
      assignee: data.task.assignee,
      newAssignee: status ? null : { username: user.preferred_username, id: user.id },
    };
    await graphql({
      query: assigneeQuery,
      vars: assigneeVars,
    });

    mutate();
  };

  return (
    <div className={classes.root}>
      <Modal open={openModal} handleClose={() => setOpenModal(null)}>
        <Paper className={classes.access}>
          <Typography gutterBottom>Отказаться от задачи</Typography>
          <Button onClick={() => handleAssignee(true)} style={{ width: '100%' }} color="secondary">
            Отказаться
          </Button>
        </Paper>
      </Modal>
      <div className={classes.container}>
        <List component="div" disablePadding>
          <ListSubheader className={classes.header}>Информация о задаче</ListSubheader>
          <Divider />
          {taskInfo.map((item) => {
            const itemProps = {};
            if (item === 'assignee') {
              itemProps.button = true;
              itemProps.onClick =
                data.task[item] === user.preferred_username ? () => setOpenModal(true) : () => handleAssignee(null);
            }
            return (
              <ListItem key={item} component="div" {...itemProps}>
                {item === 'assignee' && (
                  <ListItemIcon>
                    <Edit />
                  </ListItemIcon>
                )}
                <ListItemText primary={data.task[item]} secondary={t(`task.${item}`)} />
              </ListItem>
            );
          })}
          <TaskOperations isTaskCompleted={data.task.endTime !== null} operations={operations} />
          <Divider />
          <ListSubheader className={classes.header}>Информация о Модели</ListSubheader>
          <Divider />
          {modelInfo.map((item) => {
            const itemProps = {
              component: 'div',
            };
            if (item === 'model_alias') {
              itemProps.component = Link;
              itemProps.to = `/model/${MODEL.ROOT_MODEL_ID}/${MODEL.MODEL_VERSION}/main`;
              itemProps.button = true;
            }
            return (
              <ListItem key={item} {...itemProps}>
                {item === 'model_alias' && (
                  <ListItemIcon>
                    <LinkIcon />
                  </ListItemIcon>
                )}
                <ListItemText primary={MODEL[item.toUpperCase()]} secondary={t(`model.${item}`)} />
              </ListItem>
            );
          })}
        </List>
      </div>
    </div>
  );
};

export default withFetch(TaskModal);
