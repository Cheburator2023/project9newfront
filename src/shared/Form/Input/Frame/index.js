import { IconButton, List, ListItem, ListItemIcon, ListItemText, Typography } from '@material-ui/core';

import { makeStyles } from '@material-ui/core/styles';
import { Add, Delete } from '@material-ui/icons';
import React, { useState } from 'react';

import useSWR from 'swr';

import FrameModal from './Modal';

import query from './query';

import Hint from '../Hint';

const style = makeStyles((theme) => ({
  root: {
    display: 'flex',
  },
  list: {
    border: `2px solid ${theme.palette.grey[400]}`,
    width: '100%',
    maxHeight: 400,
    overflowY: 'auto',
    position: 'relative',
  },
  header: {
    position: 'sticky',
    top: 0,
  },
  btn: {
    width: '100%',
  },
  delete: {
    zIndex: 1,
  },
}));

const Frame = (props) => {
  const { id, artefact_id } = props;
  const classes = style();
  const [frameValue, setFrameValue] = useState([]);
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState(null);

  // Get frame form
  const vars = React.useMemo(() => ({ id: '309' }), [artefact_id]);
  const { data } = useSWR([query, vars], { refreshInterval: 0 });

  if (!data) return <div />;

  const handleAdd = () => {
    setFrameValue(frameValue.concat([{}]));
  };

  const handleDelete = (index) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    setFrameValue(frameValue.filter((v, i) => i !== index));
  };

  const handleSave = (index) => (newData) => {
    setFrameValue(frameValue.map((v, i) => (i === index ? newData : v)));
    setOpen(false);
    setItem(null);
  };

  return (
    <div className={classes.root}>
      <FrameModal
        open={Boolean(open)}
        handleClose={() => {
          setOpen(false);
          setItem(null);
        }}
        id={artefact_id}
        handleSave={handleSave(item)}
        data={item ? frameValue[item] : {}}
        form={data.frameForm || []}
      />
      <List className={classes.list} component="div" disablePadding>
        <ListItem component="div" className={classes.header}>
          <ListItemIcon>
            <IconButton onClick={handleAdd}>
              <Add />
            </IconButton>
          </ListItemIcon>
          <ListItemText
            component="div"
            disableTypography
            primary={
              <Typography component="div" variant="body1">
                {props.label}
              </Typography>
            }
            secondary={
              <Typography component="div" variant="caption" dangerouslySetInnerHTML={{ __html: props.helperText }} />
            }
          />
        </ListItem>
        {frameValue.reduce((prev, val, index) => {
          prev.push(
            <ListItem
              component="div"
              key={`frame.${id}.value.${index}`}
              button
              onClick={() => {
                setOpen(true);
                setItem(index);
              }}
            >
              <ListItemText primary={`${props.label} #${index}`} />
              <ListItemIcon style={{ zIndex: 1 }}>
                <IconButton onClick={handleDelete(index)} className={classes.delete}>
                  <Delete />
                </IconButton>
              </ListItemIcon>
            </ListItem>,
          );
          return prev;
        }, [])}
      </List>
      {props.hint && <Hint title={props.hint} select />}
    </div>
  );
};

export default Frame;
