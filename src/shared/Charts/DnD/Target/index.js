import React from 'react';
import { DropTarget } from 'react-dnd';

import useStyles from './styles';

const Target = ({ connectDropTarget, isOverCurrent, first, children, title, task, username, groups }) => {
  let canDrop = null;

  if (task)
    canDrop =
      task.MODEL.USERS.filter(
        (user) => user.username === username && task.USER_GROUPS.filter((g) => groups.includes(g.trim())).length > 0,
      ).length > 0;

  const classes = useStyles({ first, isOverCurrent, canDrop });

  return connectDropTarget(
    <div className={classes.dropZone}>
      {title}
      <div className={classes.root}>{children}</div>
    </div>,
  );
};

export default DropTarget(
  'task',
  {
    hover(props, monitor) {
      if (!props.isScrolling) {
        if (window.innerWidth - monitor.getClientOffset().x < 400) {
          props.startScrolling('toRight');
        } else if (monitor.getClientOffset().x - props.wrapper.getBoundingClientRect().left < 300) {
          props.startScrolling('toLeft');
        }
      } else if (
        window.innerWidth - monitor.getClientOffset().x > 400 &&
        monitor.getClientOffset().x - props.wrapper.getBoundingClientRect().left > 300
      ) {
        props.stopScrolling();
      }
    },
    drop(props, monitor) {
      if (monitor.didDrop()) {
        return;
      }

      const item = monitor.getItem();

      if (item.parent.id === props.id) return;
      props.dragEnd(item, props.id);
    },
  },
  (connect, monitor) => ({
    task: monitor.getItem() ? monitor.getItem().task : null,
    isOver: true,
    canDrop: monitor.canDrop(),
    isOverCurrent: monitor.isOver({ shallow: true }),
    connectDropTarget: connect.dropTarget(),
  }),
)(Target);
