import { Button, List, ListItem, ListItemText, ListSubheader, Paper } from '@material-ui/core';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

import makeStyles from './styles';

import Modal from '../../../shared/Modal';

const History = ({ data, open, handleClose }) => {
  const classes = makeStyles();

  const { pathname } = useLocation();
  const path = pathname.split('/assignment')[0];

  return (
    <Modal open={open} handleClose={handleClose}>
      <Paper>
        <List component="div" disablePadding className={classes.root}>
          <ListSubheader>Дата создания / изменения поручения</ListSubheader>
          <List component="div" disablePadding className={classes.container}>
            {data.map((assignment) => (
              <ListItem key={assignment.ID} component="div">
                <ListItemText primary={assignment.EFFECTIVE_FROM} />
                <Link to={`${path}/assignment/${assignment.ROOT_ASSIGNMENT_ID}/${assignment.ID}`}>
                  <Button variant="contained" color="primary" onClick={handleClose}>
                    Посмотреть поручение
                  </Button>
                </Link>
              </ListItem>
            ))}
          </List>
        </List>
      </Paper>
    </Modal>
  );
};

export default History;
