import { Paper, ListItem, ListItemIcon, ListItemText, List } from '@material-ui/core';
import InfoIcon from '@material-ui/icons/InfoOutlined';
import { useState } from 'react';

import useStyles from './styles';

import TaskModal from '../../../shared/Form/Task';

const TaskInfo = ({ data, mutate, modelId }) => {
  const classes = useStyles();
  const [open, setOpen] = useState(null);
  return (
    <List>
      <TaskModal
        open={open}
        handleClose={() => {
          setOpen(null);
          mutate();
        }}
        modelId={modelId}
      />
      {data.map((item) => (
        <ListItem
          key={item.id}
          component={Paper}
          classes={{
            button: classes.root,
          }}
          button
          onClick={() => setOpen(item)}
        >
          <ListItemIcon>
            <InfoIcon className={classes.svg} />
          </ListItemIcon>
          <ListItemText
            primary={item.TASK_NAME}
            secondary={item.TASK_DESC}
            classes={{
              primary: classes.textPrimary,
              secondary: classes.textSecondary,
            }}
          />
        </ListItem>
      ))}
    </List>
  );
};

export default TaskInfo;
