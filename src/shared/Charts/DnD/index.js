import { Typography, ImageList, CircularProgress, ImageListItem } from '@material-ui/core';
import { useState, useRef, useCallback, useEffect } from 'react';

import demoData from './demo';
import query from './query';
import SourceBox from './Source';

import useStyles from './styles';

import TargetBox from './Target';

import { withFetch } from '../../FetchProvider';

const DnD = ({ data = demoData, tasks = 'tasks', graphql, mutate }) => {
  const classes = useStyles();
  const [items, setItems] = useState(data);
  const [open, setOpen] = useState(null);
  const [allowedItems, setAllowedItems] = useState(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const intervalRef = useRef();
  const wrapper = useRef(null);

  useEffect(() => {
    setItems(data);
  }, [data]);

  const handleDragStart = ({ task }) => {
    const newAllowedItems = items.reduce((result, { id, username, groups }) => {
      if (
        id === 'open' ||
        (task.MODEL.USERS.some(({ username: itemUsername }) => username === itemUsername) &&
          task.USER_GROUPS.some((group) => groups.indexOf(group.trim())))
      ) {
        result.push(id);
      }

      return result;
    }, []);

    setAllowedItems(newAllowedItems);
  };

  const handleDragEnd = () => {
    setAllowedItems(null);
    clearInterval(intervalRef.current);
  };

  const handleAssignmentTask = async (item, source) => {
    setOpen(true);
    const newSource = items.find((d) => d.id === source);

    const vars = {
      id: item.id,
      assignee: item.parent.username,
      newAssignee: newSource.id === 'open' ? null : { id: newSource.id, username: newSource.username },
    };

    const reassigneedStatus = await graphql({ query, vars });

    if (reassigneedStatus.taskAssigned) {
      await mutate();
    }

    setOpen(null);
  };

  const scrollLeft = useCallback(() => {
    function scroll(el) {
      el.scrollLeft -= 10;
    }

    intervalRef.current = setInterval(scroll, 10, wrapper.current);
  }, []);

  const scrollRight = useCallback(() => {
    function scroll(el) {
      el.scrollLeft += 10;
    }

    intervalRef.current = setInterval(scroll, 10, wrapper.current);
  }, []);

  const stopScrolling = useCallback(() => {
    clearInterval(intervalRef.current);
    setIsScrolling(false);
  }, []);

  const startScrolling = useCallback((direction) => {
    switch (direction) {
      case 'toLeft':
        setIsScrolling(true);
        scrollLeft();
        break;
      case 'toRight':
        setIsScrolling(true);
        scrollRight();
        break;
      default:
        break;
    }
  }, []);

  return (
    <div className={classes.root}>
      {open ? (
        <div className={classes.progress}>
          <CircularProgress />
        </div>
      ) : null}
      <ImageList ref={wrapper} component="div" gap={16} cols={5} rowHeight="auto" className={classes.gridList}>
        {items.map((item, index) => {
          if (allowedItems && !allowedItems.includes(item.id)) {
            return '';
          }
          return (
            <ImageListItem
              key={item.id}
              component="div"
              className={`${classes.item} ${index === 0 && classes.itemFirst}`}
            >
              <TargetBox
                first={index === 0}
                id={item.id}
                username={item.username}
                groups={item.groups}
                dragEnd={handleAssignmentTask}
                isScrolling={isScrolling}
                startScrolling={startScrolling}
                stopScrolling={stopScrolling}
                wrapper={wrapper?.current}
                title={
                  <Typography variant="body2" component="div" className={classes.title}>
                    {item.username}
                  </Typography>
                }
              >
                <div className={classes.targetContent}>
                  {item[tasks].map((task) => (
                    <SourceBox
                      key={`dnd.item.${task.id}`}
                      id={task.id}
                      data={{ parent: { ...item }, task }}
                      first={index === 0}
                      dragStart={handleDragStart}
                      dragEnd={handleDragEnd}
                    >
                      {task}
                    </SourceBox>
                  ))}
                </div>
              </TargetBox>
            </ImageListItem>
          );
        })}
      </ImageList>
    </div>
  );
};

export default withFetch(DnD);
