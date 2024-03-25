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
  FormControl,
  InputLabel,
  Typography,
  MenuItem,
  Checkbox,
  Button,
} from '@material-ui/core';
import { useState } from 'react';

import styles from './styles.module.css';

const ValuesTable = ({ artefact, editArtefact, setArtefact, artefactValuesMaxId, setErrorInValues }) => {
  const [error, setError] = useState(false);
  const [errorIndex, setErrorIndex] = useState(null);
  const [errorValue, setErrorValue] = useState('');

  const textFieldChangeHandler = (e, key, i) => {
    editArtefact.VALUES[i][key] = e.target.value;
  };

  const parentValueChecker = (value, id) => {
    if (value.ARTEFACT_PARENT_VALUE_ID === id) {
      return true;
    }
    if (value.ARTEFACT_PARENT_VALUE_ID === null) {
      return false;
    }
    if (value.ARTEFACT_PARENT_VALUE_ID !== id) {
      return parentValueChecker(
        artefact.VALUES.find((artefactValue) => artefactValue.ARTEFACT_VALUE_ID === value.ARTEFACT_PARENT_VALUE_ID),
        id,
      );
    }
  };

  const selectChangeHandler = (e, i) => {
    if (!e.target.value) {
      if (error) {
        if (!parentValueChecker(artefact.VALUES[errorIndex], artefact.VALUES[i].ARTEFACT_VALUE_ID)) {
          setError(false);
          setErrorIndex(null);
          setErrorValue('');
          setErrorInValues(false);
        }
      }
      editArtefact.VALUES[i].ARTEFACT_PARENT_VALUE_ID = null;
    } else if (
      parentValueChecker(
        artefact.VALUES.find((value) => value.ARTEFACT_VALUE === e.target.value),
        artefact.VALUES[i].ARTEFACT_VALUE_ID,
      )
    ) {
      setError(true);
      setErrorIndex(i);
      setErrorValue(e.target.value);
      setErrorInValues(true);
    } else {
      if (error) {
        setError(false);
        setErrorIndex(null);
        setErrorValue('');
        setErrorInValues(false);
      }
      const parentValueId = artefact.VALUES.find((value) => value.ARTEFACT_VALUE === e.target.value).ARTEFACT_VALUE_ID;
      editArtefact.VALUES[i].ARTEFACT_PARENT_VALUE_ID = parentValueId;
    }
  };

  const checkboxValuesChangeHandler = (e, i) => {
    editArtefact.VALUES[i].IS_ACTIVE_FLG = e.target.checked ? '1' : '0';
  };

  const addLineClickHandler = () => {
    setArtefact({
      ...editArtefact,
      VALUES: [
        ...editArtefact.VALUES,
        {
          ARTEFACT_ID: artefact.ARTEFACT_ID,
          ARTEFACT_VALUE: '',
          ARTEFACT_VALUE_ID: artefactValuesMaxId + 1,
          IS_ACTIVE_FLG: '1',
          ARTEFACT_PARENT_VALUE_ID: null,
        },
      ],
    });
  };

  return (
    <>
      <Typography style={{ paddingTop: '25px' }} variant="h6">
        Редактирование значений
      </Typography>
      <TableContainer component={Paper}>
        <Table id="edit-artefacts-table" className={styles.table}>
          <TableHead>
            <TableRow>
              <TableCell style={{ width: '50%' }}>Значение</TableCell>
              <TableCell style={{ width: '40%' }}>Родительское значение в иерархии</TableCell>
              <TableCell>Признак активности</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {artefact.VALUES.map((value, i) => (
              <TableRow key={i}>
                <TableCell className={styles.artefactValuesTableCell}>
                  <TextField
                    fullWidth
                    defaultValue={value.ARTEFACT_VALUE}
                    onChange={(e) => textFieldChangeHandler(e, 'ARTEFACT_VALUE', i)}
                  />
                </TableCell>
                <TableCell className={styles.artefactValuesTableCell}>
                  {error && errorIndex === i ? (
                    <FormControl error>
                      <InputLabel id="errorValue">Выберите другое значение</InputLabel>
                      <Select
                        className={styles.select}
                        defaultValue={errorValue}
                        fullWidth
                        labelId="errorValue"
                        onChange={(e) => selectChangeHandler(e, i)}
                        renderValue={(value) => `⚠️  ${value}`}
                      >
                        <MenuItem value="">(Нет)</MenuItem>
                        {artefact.VALUES.filter(
                          ({ ARTEFACT_VALUE_ID }) => ARTEFACT_VALUE_ID !== value.ARTEFACT_VALUE_ID,
                        ).map((artefactValue) => (
                          <MenuItem value={artefactValue.ARTEFACT_VALUE}>{artefactValue.ARTEFACT_VALUE}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  ) : (
                    <Select
                      className={styles.select}
                      defaultValue={
                        value.ARTEFACT_PARENT_VALUE_ID
                          ? artefact.VALUES.find(
                              (artefactValue) => value.ARTEFACT_PARENT_VALUE_ID === artefactValue.ARTEFACT_VALUE_ID,
                            ).ARTEFACT_VALUE
                          : ''
                      }
                      onChange={(e) => selectChangeHandler(e, i)}
                    >
                      <MenuItem value="">(Нет)</MenuItem>
                      {artefact.VALUES.filter(
                        ({ ARTEFACT_VALUE_ID }) => ARTEFACT_VALUE_ID !== value.ARTEFACT_VALUE_ID,
                      ).map((artefactValue, j) => (
                        <MenuItem key={j} value={artefactValue.ARTEFACT_VALUE}>
                          {artefactValue.ARTEFACT_VALUE}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                </TableCell>
                <TableCell className={styles.artefactValuesTableCell}>
                  <Checkbox
                    defaultChecked={value.IS_ACTIVE_FLG === '1'}
                    onChange={(e) => checkboxValuesChangeHandler(e, i)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Button id={styles.saveBtn} variant="contained" onClick={addLineClickHandler}>
        Добавить значение
      </Button>
    </>
  );
};

export default ValuesTable;
