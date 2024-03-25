import {
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  TextField,
  Select,
  MenuItem,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  InputLabel,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  Checkbox,
} from '@material-ui/core';
import { useState, useEffect, useMemo } from 'react';

import ValuesTable from './EditArtefactValuesTable';
import { mapValues } from './helpers/artefactValuesMapper';
import styles from './styles.module.css';

let editArtefactObj = {};

const EditArtefact = (props) => {
  const [artefact, setArtefact] = useState(props.artefact);
  const [errorInValues, setErrorInValues] = useState(false);

  const textFieldChangeHandler = (e, key) => {
    editArtefactObj[key] = e.target.value;
  };

  const saveButtonClickHandler = () => {
    if (artefact.ARTEFACT_TYPE_ID === 3 || artefact.ARTEFACT_TYPE_ID === 5) {
      props.editArtefactValues(editArtefactObj.VALUES);
    }
    props.editArtefact(
      mapValues(
        {
          ARTEFACT_ID: editArtefactObj.ARTEFACT_ID,
          ARTEFACT_LABEL: editArtefactObj.ARTEFACT_LABEL,
          ARTEFACT_TECH_LABEL: editArtefactObj.ARTEFACT_TECH_LABEL,
          ARTEFACT_DESC: editArtefactObj.ARTEFACT_DESC,
          IS_MAIN_INFO_FLG: editArtefactObj.IS_MAIN_INFO_FLG,
          IS_CLASS_FLG: editArtefactObj.IS_CLASS_FLG,
          IS_EDIT_FLG: editArtefactObj.IS_EDIT_FLG,
          ARTEFACT_TYPE_ID: editArtefactObj.ARTEFACT_TYPE_ID,
        },
        artefact,
      ),
    );
    props.modalCloseHandler(true);
  };

  const checkboxChangeHandler = (e) => {
    const { name, checked } = e.target;

    editArtefactObj[name] = checked ? '1' : '0';
  };

  const setEditArtefactObj = () => {
    editArtefactObj = { ...artefact };
    return editArtefactObj;
  };

  const closeModal = () => {
    props.modalCloseHandler(true);
  };

  return (
    <Dialog onClose={closeModal} maxWidth="lg" aria-labelledby="customized-dialog-title" open={props.open}>
      <DialogTitle id="customized-dialog-title">
        <Typography>Редактирование артефакта</Typography>
      </DialogTitle>
      <DialogContent dividers>
        <Typography component="div">
          <TextField
            className={styles.textField}
            label="Название"
            defaultValue={artefact.ARTEFACT_LABEL}
            onChange={(e) => textFieldChangeHandler(e, 'ARTEFACT_LABEL')}
          />
          <TextField
            disabled
            className={styles.textField}
            label="Внутреннее имя"
            defaultValue={artefact.ARTEFACT_TECH_LABEL}
          />
          <TextField
            className={styles.textField}
            label="Описание"
            defaultValue={artefact.ARTEFACT_DESC}
            onChange={(e) => textFieldChangeHandler(e, 'ARTEFACT_DESC')}
          />
          <TextField
            className={styles.textField}
            disabled
            label="Тип"
            defaultValue={props.typesDictionary[artefact.ARTEFACT_TYPE_ID]}
          />
          <FormControl style={{ margin: '5px' }}>
            <FormLabel>Признак основной информации</FormLabel>
            <FormControlLabel
              name="IS_MAIN_INFO_FLG"
              control={<Checkbox defaultChecked={artefact.IS_MAIN_INFO_FLG === '1'} onChange={checkboxChangeHandler} />}
              labelPlacement="top"
            />
          </FormControl>
        </Typography>
        <Typography component="div" style={{ display: 'flex', justifyContent: 'space-around' }}>
          <FormControl style={{ margin: '5px' }}>
            <FormLabel>Признак редактируемости</FormLabel>
            <FormControlLabel
              name="IS_EDIT_FLG"
              control={<Checkbox defaultChecked={artefact.IS_EDIT_FLG === '1'} onChange={checkboxChangeHandler} />}
              disabled={artefact.ARTEFACT_TYPE_DESC !== 'text'}
              labelPlacement="top"
            />
          </FormControl>
          <FormControl style={{ margin: '5px' }}>
            <FormLabel>Признак отправки уведомлений об изменениях</FormLabel>
            <FormControlLabel
              name="IS_NOTIFY_FLG"
              control={<Checkbox defaultChecked={artefact.IS_NOTIFY_FLG === '1'} onChange={checkboxChangeHandler} />}
              disabled={artefact.ARTEFACT_TYPE_DESC !== 'text'}
              labelPlacement="top"
            />
          </FormControl>
        </Typography>
        {(artefact.ARTEFACT_TYPE_ID === 3 || artefact.ARTEFACT_TYPE_ID === 5) && (
          <ValuesTable
            artefact={artefact}
            editArtefact={setEditArtefactObj()}
            setArtefact={setArtefact}
            artefactValuesMaxId={props.artefactValuesMaxId}
            setErrorInValues={setErrorInValues}
          />
        )}
      </DialogContent>
      <DialogActions>
        <Button disabled={errorInValues} id={styles.saveBtn} variant="contained" onClick={saveButtonClickHandler}>
          Сохранить
        </Button>
        <Button id={styles.saveBtn} variant="contained" onClick={closeModal}>
          Отменить
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditArtefact;
