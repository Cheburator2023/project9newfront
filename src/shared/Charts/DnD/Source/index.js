import { Typography } from '@material-ui/core';
import React from 'react';
import { DragSource } from 'react-dnd';

import useStyles from './styles';

const Source = ({ connectDragSource, isDragging, data, first }) => {
  const classes = useStyles({ first, isDragging });

  return connectDragSource(
    <div className={classes.root}>
      <div className={classes.header}>
        <Typography className={classes.label} variant="button" component="div">
          Название задачи:
        </Typography>
        <Typography className={classes.value} variant="body2" component="div" gutterBottom data-test-id="taskName">
          {data.task.name}
        </Typography>
      </div>
      <div>
        <Typography className={classes.label} variant="subtitle2" component="div">
          Идентификатор модели Разработчика:
        </Typography>
        <Typography className={classes.value} variant="body2" component="div" gutterBottom data-test-id="modelAlias">
          {data.task.MODEL.MODEL_ALIAS}
        </Typography>
      </div>
      <div>
        <Typography className={classes.label} variant="subtitle2" component="div">
          Название Модели / Алгоритма:
        </Typography>
        <Typography className={classes.value} variant="body2" component="div" gutterBottom data-test-id="modelName">
          {data.task.MODEL.MODEL_NAME}
        </Typography>
      </div>
    </div>,
  );
};

export default DragSource(
  'task',
  {
    beginDrag(props) {
      // Return the data describing the dragged item
      const item = { id: props.id, ...props.data };
      setTimeout(() => {
        props.dragStart(item);
      }, 1);
      return item;
    },
    endDrag(props) {
      const item = { id: props.id, ...props.data };
      props.dragEnd(item);
      return item;
    },
  },
  (connect, monitor) => ({
    connectDragSource: connect.dragSource(),
    isDragging: monitor.isDragging(),
  }),
)(Source);

