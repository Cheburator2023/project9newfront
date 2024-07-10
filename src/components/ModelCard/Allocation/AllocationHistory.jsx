import {
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Paper,
  Typography,
} from '@material-ui/core';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import { useMemo } from 'react';

import Modal from 'src/shared/Modal/index';
import useSWR from 'swr';

import { GET_ALLOCATION_USAGE_HIST } from './queries';
import { allocationHistoryStyles as useStyles } from './styles';

const AllocationHistory = ({ usage_id, field }) => {
  const classes = useStyles();

  const variables = useMemo(
    () => ({ usage_id, field }),
    [usage_id, field]
  );

  const { data, error } = useSWR([GET_ALLOCATION_USAGE_HIST, variables]);

  const sortedData = useMemo(() => {
    if (!data) return [];
    return data.allocationUsageHist.sort((a, b) =>
      new Date(b.EFFECTIVE_FROM) - new Date(a.EFFECTIVE_FROM)
    );
  }, [data]);

  if (error) return <div>Error loading data</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <Paper className={ classes.root }>
      <Typography variant="h6" color="textPrimary" gutterBottom>
        { `История изменения поля "${ field === 'percentage' ? 'Процентное соотношение' : 'Комментарий' }"` }
      </Typography>
      <List>
        { sortedData.map((entry, index) => (
          <ListItem key={ index }>
            <ListItemAvatar>
              <Avatar>
                <AccountCircleIcon/>
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={
                <>
                  <Typography variant="body2" color="textPrimary" className={ classes.inline }>
                    { entry.CREATOR_FULL_NAME || 'Автор неизвестен' }
                  </Typography>
                  <span>&nbsp;&nbsp;</span>
                  <Typography variant="body2" color="textSecondary" className={ classes.inline }>
                    { new Date(entry.EFFECTIVE_FROM).toLocaleString() }
                  </Typography>
                </>
              }
              secondary={
                <Typography variant="body1" color="textPrimary">
                  { entry.VALUE || 'Значение отсутствует' }
                </Typography>
              }
            />
          </ListItem>
        )) }
      </List>
    </Paper>
  );
};

const AllocationHistoryModal = (props) => (
  <Modal open={ props.open } handleClose={ props.handleClose }>
    <AllocationHistory { ...props.open } />
  </Modal>
);

export default AllocationHistoryModal;
