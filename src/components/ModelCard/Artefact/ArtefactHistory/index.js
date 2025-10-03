import { Box, List, ListItem, ListItemText, Paper } from '@material-ui/core';
import { useMemo } from 'react';
import useSWR from 'swr';

import query from './query';
import useStyles from './styles';
import { formatDateForSumRM } from '../../../../utils/sumrmDateFormatter';

import Modal from '../../../../shared/Modal';

const ArtefactHistory = ({ id, model }) => {
  const classes = useStyles();
  const vars = useMemo(
    () => ({
      model,
      artefact: id,
    }),
    [id, model],
  );
  const { data } = useSWR([query, vars]);

  const sortedData = useMemo(
    () =>
      data
        ? data.artefactHistory.sort((a, b) => b.EFFECTIVE_FROM.toString().localeCompare(a.EFFECTIVE_FROM.toString()))
        : [],
    [data],
  );

  if (!data) return <div>Loading...</div>;

  const artefactLabel = data.artefactHistory.length > 0 ? data.artefactHistory[0].ARTEFACT_LABEL : 'Артефакт не найден';

  return (
    <Paper className={classes.root}>
      <Box fontWeight="fontWeightBold" fontSize="body1.fontSize">
        {`История изменения артефакта "${artefactLabel}"`}
      </Box>
      <List component="div">
        {sortedData.map((a, i) => (
          <ListItem key={`artefact.history.${a.ARTEFACT_ID}.${i}`}>
            <ListItemText
              primary={a.ARTEFACT_STRING_VALUE || a.ARTEFACT_VALUE || 'Значение отсутствует'}
              secondary={formatDateForSumRM(a.EFFECTIVE_FROM.timestampt, a.EFFECTIVE_FROM.dateFormatted, a.ARTEFACT_ID)}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default (props) => (
  <Modal open={props.open} handleClose={props.handleClose}>
    <ArtefactHistory {...props} />
  </Modal>
);
