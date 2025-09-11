import {
  List,
  ListItem,
  ListItemSecondaryAction,
  ListItemText,
  IconButton,
  TextField,
  Paper,
  Tooltip,
  Button,
} from '@material-ui/core';
import EditIcon from '@material-ui/icons/Edit';
import { useKeycloak } from '@react-keycloak/web';
import { useState, useEffect, useMemo } from 'react';

import EditArtefact from './EditArtefact';
import styles from './styles.module.css';

import { useKeycloakClient } from '../../../keycloak/useKeycloakClient';

const ArtefactsList = (props) => {
  const [artefact, setArtefact] = useState(null);
  const [artefactValuesMaxId, setArtefactValuesMaxId] = useState(0);
  const [searchValue, setSearchValue] = useState('');

  const { data, height } = props;

  const { keycloak } = useKeycloakClient();

  const getMaxArtefactId = (idsArray) => Math.max.apply(null, idsArray);

  useEffect(() => {
    const valuesIds = [];
    data.artefacts.forEach((artefact) => {
      if (artefact.ARTEFACT_TYPE_ID === 3 || artefact.ARTEFACT_TYPE_ID === 5) {
        artefact.VALUES.forEach((value) => {
          valuesIds.push(value.ARTEFACT_VALUE_ID);
        });
      }
    });
    const maxValueId = getMaxArtefactId(valuesIds);
    setArtefactValuesMaxId(maxValueId);
  }, [data.artefacts]);

  const editButtonClickHandler = (e, clickedArtefact) => {
    setArtefact(clickedArtefact);
  };

  const modalCloseHandler = (shouldRefetchData) => {
    setArtefact(null);
    if (shouldRefetchData) {
      props.refetchData();
    }
  };

  const searchFieldChangeHandler = (e) => {
    setSearchValue(e.target.value);
  };

  const artefactTypesDictionary = useMemo(
    () =>
      !data.types
        ? {}
        : data.types.reduce((acc, curr) => {
            acc[curr.ARTEFACT_TYPE_ID] = curr.ARTEFACT_TYPE_DESC;
            return acc;
          }, {}),
    [data.types],
  );

  const artefactsToRender = useMemo(() => {
    const artefacts = !searchValue
      ? data.artefacts
      : data.artefacts.filter((searchFilterArtefact) => searchFilterArtefact.ARTEFACT_LABEL.includes(searchValue));
    return artefacts.map((art) => (
      <ListItem key={art.ARTEFACT_ID}>
        {art.BPMN_NAME ? (
          <ListItemText
            className={styles.ListItemText}
            primary={art.ARTEFACT_LABEL}
            secondary={`${art.TASK_NAME} / ${art.BPMN_NAME}`}
          />
        ) : (
          <ListItemText className={styles.ListItemText} primary={art.ARTEFACT_LABEL} secondary={art.TASK_NAME} />
        )}
        <ListItemSecondaryAction>
          <Tooltip title="Редактировать">
            <IconButton onClick={(e) => editButtonClickHandler(e, art)}>
              <EditIcon />
            </IconButton>
          </Tooltip>
        </ListItemSecondaryAction>
      </ListItem>
    ));
  }, [searchValue, data.artefacts]);

  return (
    <>
      {artefact && (
        <EditArtefact
          typesDictionary={artefactTypesDictionary}
          artefact={artefact}
          modalCloseHandler={modalCloseHandler}
          artefactValuesMaxId={artefactValuesMaxId}
          open={!!artefact}
          addArtefactValues={props.addArtefactValues}
          editArtefact={props.editArtefact}
          editArtefactValues={props.editArtefactValues}
        />
      )}
      <div style={{ height: 'calc(100vh - 214px)' }} id={styles.content}>
        <div className={styles.header}>
          <TextField
            style={{ width: '400px' }}
            className={styles.textField}
            placeholder="Поиск"
            onChange={searchFieldChangeHandler}
          />
        </div>
        <ListItem id={styles.listItem}>
          <ListItemText primary="Название артефакта" />
        </ListItem>
        <Paper style={{ height: 'calc(100vh - 314px)' }} id={styles.list}>
          <List>{artefactsToRender}</List>
        </Paper>
      </div>
      <Button
        variant="contained"
        onClick={() => {
          const win = window.open(keycloak.authServerUrl, '_blank');
          win.focus();
        }}
      >
        Keycloack
      </Button>
    </>
  );
};

export default ArtefactsList;
