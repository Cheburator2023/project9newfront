import {
  Chip,
  CircularProgress,
  Collapse,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Tooltip,
} from '@material-ui/core';
import { Add, Delete, ExpandMore, PlaylistAdd } from '@material-ui/icons';
import React, { useState, useMemo, useContext } from 'react';

import AddUserModal from './AddUserModal';

import removeUser from './removeUserQuery';
import TaskAssignmentModal from './TaskAssignmentModal';
import taskAssigned from './TaskAssignmentModal/query';

import { withFetch } from '../../../shared/FetchProvider';
import t from '../../../utils/translator/translatorFunc';
import { taskMenu } from '../../AppLayout/Layout/constants';

import { UserContext } from '../../AppLayout/Layout/UserContext';

const Users = ({ data, graphql, model, tasks, mutate }) => {
  const [open, setOpen] = useState(null);
  const [modalOpen, setModalOpen] = useState(null);

  const [assignmentModalOpen, setAssignmentModalOpen] = useState(null);
  const [assignmentUser, setAssignmentUser] = useState(null);
  const [tasksToAssignment, setTasksToAssignment] = useState([]);
  const [tasksToDelete, setTasksToDelete] = useState([]);
  const [usersToDelete, setUsersToDelete] = useState([]);

  const user = useContext(UserContext);
  const groups = user.groups || [];
  const cardGroups = [
    {
      name: 'business_customer',
      allow: ['mipm', 'ds', 'ds_lead', 'business_customer'].filter((item) => groups.includes(item)).length > 0,
    },
    {
      name: 'mipm',
      allow: ['mipm', 'ds', 'ds_lead', 'business_customer'].filter((item) => groups.includes(item)).length > 0,
    },
    { name: 'ds', allow: null },
    { name: 'de', allow: null },
    { name: 'modelops', allow: null },
    { name: 'validator', allow: null },
    {
      name: 'release_manager',
      allow:
        ['release_manager', 'ds', 'ds_lead', 'mipm', 'business_customer'].filter((item) => groups.includes(item))
          .length > 0,
    },
    { name: 'data_expert', allow: null },
  ];

  /**
   * Task assignment helpers
   */

  /**
   * Check if the current user is a lead
   * Lead can assign and unassign tasks
   */
  const isAllowAssign = useMemo(
    () =>
      Boolean(
        taskMenu
          .filter(({ name }) => name === 'task.menu.control')
          .shift()
          .allow.filter((g) => user.groups.includes(g)).length,
      ),
    [],
  );

  /**
   * Check if a user can be assigned as the task performer
   */
  const allowedAssignmentTasks = (user) => {
    if (!user) return [];

    return tasks.filter(
      (task) => task.assignee === null && task.USER_GROUPS.some((group) => group.trim() === user.role),
    );
  };

  /**
   * Return the list of tasks assigned to the user
   */
  const getUserTasks = (user) => {
    if (!user) return [];

    return tasks.filter(
      (task) => task.assignee === user.username && task.USER_GROUPS.some((group) => group.trim() === user.role),
    );
  };

  const handleAddTasks = (user) => {
    setAssignmentUser(user);
    setAssignmentModalOpen(true);
  };

  const handleMutateAfterAssignment = async () => {
    setTasksToAssignment((prevState) => ({
      ...prevState,
      isAwait: true,
    }));
    await mutate();
    setTasksToAssignment((prevState) => ({
      ...prevState,
      item: null,
      isAwait: false,
    }));
  };

  const handleDeleteTasks = async (tasks) => {
    /**
     * Добавляем задачи в стейт, проверяем что бы не было дубликатов
     */
    const newState = tasks.filter((task) => !tasksToDelete.some((t) => task.id === t.id));
    if (!newState.length) return;
    setTasksToDelete((prevState) => [...prevState, ...newState]);

    const result = await Promise.all(newState.map(async ({ id }) => deleteTask(id)));

    /**
     * Удаляем из стейта задачи которые были сняты с пользователя
     */
    if (result.filter(Boolean).length) {
      setTasksToDelete((prevState) => [...prevState.filter(({ id }) => !result.includes(id))]);

      mutate();
    } else {
      setTasksToDelete([]);
    }
  };

  const deleteTask = async (id) => {
    const response = await graphql({
      query: taskAssigned,
      vars: {
        id,
        newAssignee: null,
      },
    });

    return response?.taskAssigned ? id : false;
  };

  const handleDeleteUser = async (user) => {
    /**
     * Добавляем пользователя в стейт, проверяем что бы не было дубликатов
     */
    const newState = usersToDelete.some(({ username }) => username === user.username) ? [] : [user];
    if (!newState.length) return;
    setUsersToDelete((prevState) => [...prevState, ...newState]);

    /**
     * Проверяем наличие задач у пользователя, если задачи есть, снимаем их с пользователя
     */
    const userTasks = getUserTasks(user);
    if (userTasks.length) {
      await handleDeleteTasks(userTasks);
    }

    /**
     * Проверяем удалось ли удалить все модели у пользователя, если нет, то прерываем удаление пользователя
     * @TODO: добавить проверку что у пользователя не осталось задач
     * @TODO: добавить оповещение что удалить пользователя не удалось, если остались задачи
     */
    // if (tasksToDelete.length) {
    //     setUsersToDelete([])
    //     return false
    // }

    const result = await Promise.all(newState.map(async (user) => deleteUser(user)));

    /**
     * Удаляем из стейта пользователей которые были удалены
     */
    if (result.filter(Boolean).length) {
      setUsersToDelete((prevState) => [...prevState.filter((user) => !result.includes(user.username))]);

      mutate();
    } else {
      setUsersToDelete([]);
    }
  };

  const deleteUser = async (user) => {
    const { __typename, ...rest } = user;
    const response = await graphql({
      query: removeUser,
      vars: {
        model,
        user: rest,
      },
    });

    return response?.removeUser ? user.username : false;
  };

  const handleClick = (g) => setOpen(open === g ? null : g);
  const handleModal = (g) => setModalOpen(g);
  return (
    <div>
      <AddUserModal
        open={modalOpen}
        handleClose={() => {
          setModalOpen(null);
          mutate();
        }}
        model={model}
      />
      <TaskAssignmentModal
        open={assignmentModalOpen}
        handleClose={() => {
          setAssignmentModalOpen(null);
        }}
        handleCloseWithUpdate={() => {
          setAssignmentModalOpen(null);
          handleMutateAfterAssignment();
        }}
        tasks={allowedAssignmentTasks(assignmentUser)}
        user={assignmentUser}
      />
      <List component="div">
        {cardGroups.reduce((prev, g) => {
          prev.push(
            <ListItem
              style={{ marginTop: 10 }}
              component={Paper}
              key={g.name}
              button
              onClick={() => handleClick(g.name)}
            >
              <ListItemText primary={t(`user.${g.name}`)} />
              <ListItemIcon>
                <ExpandMore />
              </ListItemIcon>
            </ListItem>,
          );
          prev.push(
            <Collapse in={open === g.name} key={`${g.name}.users`}>
              {data
                .filter((d) => d.role && d.role.indexOf(g.name) === 0)
                .sort((d) => (d.role === `${g.name}_lead` ? 1 : -1))
                .map((item, index) => (
                  <ListItem key={`${g.name}.${item.username}.${index}`}>
                    <ListItemText
                      primary={item.username}
                      secondary={item.role === `${g.name}_lead` ? 'Руководитель' : null}
                    />
                    {isAllowAssign &&
                      getUserTasks(item).map((task) => (
                        <Chip
                          key={task.id}
                          label={task.TASK_NAME}
                          onDelete={() => handleDeleteTasks([task])}
                          style={{ marginLeft: '10px', maxWidth: '300px', justifyContent: 'space-between' }}
                          deleteIcon={
                            tasksToDelete.some((item) => item.id === task.id) ? (
                              <CircularProgress size={20} style={{ display: 'flex' }} />
                            ) : (
                              <Tooltip title="Удалить задачу">
                                <Delete data-test-id="taskDeleteUser" />
                              </Tooltip>
                            )
                          }
                        />
                      ))}
                    {isAllowAssign && Boolean(allowedAssignmentTasks(item).length) && (
                      <ListItemIcon style={{ justifyContent: 'center' }}>
                        {tasksToAssignment.item?.username === item.username ? (
                          <CircularProgress size={20} />
                        ) : (
                          <Tooltip title="Назначить задачу">
                            <IconButton data-test-id="taskAssignButton" onClick={() => handleAddTasks(item)}>
                              <PlaylistAdd />
                            </IconButton>
                          </Tooltip>
                        )}
                      </ListItemIcon>
                    )}
                    {(groups.includes(`${g.name}_lead`) || g.allow) && (
                      <ListItemIcon>
                        {usersToDelete.some((user) => user.username === item.username) ? (
                          <CircularProgress size={20} style={{ margin: '14px' }} />
                        ) : (
                          <Tooltip title={`Удалить ответственного: ${item.username}`}>
                            <IconButton data-test-id="userDeleteButton" onClick={() => handleDeleteUser(item)}>
                              <Delete />
                            </IconButton>
                          </Tooltip>
                        )}
                      </ListItemIcon>
                    )}
                  </ListItem>
                ))}
              {(groups.includes(`${g.name}_lead`) || g.allow) && (
                <ListItem component="div" button onClick={() => handleModal(g.name)}>
                  <ListItemIcon>
                    <Add />
                  </ListItemIcon>
                  <ListItemText primary={`Добавить ответственного ${t(`user.${g.name}`)}`} />
                </ListItem>
              )}
            </Collapse>,
          );
          return prev;
        }, [])}
      </List>
    </div>
  );
};

export default withFetch(Users);
