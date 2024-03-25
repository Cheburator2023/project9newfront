import {
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  FormControl,
  MenuItem,
  Select,
} from '@material-ui/core';
import { makeStyles, alpha } from '@material-ui/core/styles';
import { Add, Delete, Edit, Save } from '@material-ui/icons';
import React, { useEffect, useState } from 'react';

import { headers, catData, actionText } from './constants';

const styles = makeStyles((theme) => ({
  header: {
    background: theme.palette.grey[200],
  },
  btn: {
    width: '100%',
    marginTop: theme.spacing(1),
  },
  input: {
    width: '100%',
  },
  new: {
    background: alpha(theme.palette.primary.main, 0.08),
  },
}));

export function RangTable({ value, editable, disabled, onDelete, onEdit, onAdd }) {
  const classes = styles();

  const [rows, setRow] = useState(value);
  const [edit, setEdit] = useState(null);

  useEffect(() => {
    setRow(value);
  }, [value]);

  const handleAdd = () => {
    const newRow = {};

    if (rows.length) {
      newRow['scale_rank_min'.toUpperCase()] = rows[rows.length - 1]['scale_rank_max'.toUpperCase()] || '';
    }

    const newRows = rows.concat([newRow]);

    setEdit(newRows.length - 1);
    setRow(newRows);
  };

  const handleDelete = (index) => async () => {
    const deleteRow = rows[index];

    if (deleteRow.SYS_SCALE_RANK_ID) {
      const status = await onDelete(deleteRow);

      if (status) {
        const newRows = rows.filter((r, i) => i !== index);

        setRow(newRows);
        setEdit(null);
      }
    } else {
      const newRows = rows.filter((r, i) => i !== index);

      setRow(newRows);
      setEdit(null);
    }
  };

  const handelChange = (index, key) => (e) => {
    const newRows = rows.map((row, i) =>
      i === index
        ? {
            ...row,
            [key.toUpperCase()]: e.target.value,
          }
        : row,
    );

    setRow(newRows);
  };

  const handleSave = (index) => async () => {
    const row = rows[index];

    if (!row.SYS_SCALE_RANK_ID) {
      await onAdd(rows[index]).then((status) => {
        if (status) setEdit(null);
      });
    }

    if (row.SYS_SCALE_RANK_ID) {
      await onEdit(rows[index]).then((status) => {
        if (status) setEdit(null);
      });
    }
  };

  return (
    <div>
      <TableContainer component="div">
        <Table component="div">
          <TableHead component="div">
            <TableRow component="div" className={classes.header}>
              {editable && (
                <TableCell padding="checkbox" component="div">
                  <div />
                </TableCell>
              )}
              {headers.map((h) => (
                <TableCell component="div" key={`table.input.${h}`}>
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody component="div">
            {rows.map((row, index) => (
              <TableRow
                component="div"
                key={`table.input.row.${index}`}
                className={!row.SYS_SCALE_RANK_ID ? classes.new : null}
              >
                {editable && (
                  <TableCell padding="checkbox" component="div">
                    <div style={{ display: 'flex' }}>
                      <IconButton data-test-id="rangItemDelete" size="small" onClick={handleDelete(index)}>
                        <Delete />
                      </IconButton>
                      {edit !== index && (
                        <IconButton
                          data-test-id="rangItemEdit"
                          size="small"
                          style={{ marginLeft: 12 }}
                          onClick={() => setEdit(index)}
                        >
                          <Edit />
                        </IconButton>
                      )}
                      {edit === index && (
                        <IconButton
                          data-test-id="rangItemSave"
                          size="small"
                          style={{ marginLeft: 12 }}
                          onClick={handleSave(index)}
                        >
                          <Save />
                        </IconButton>
                      )}
                    </div>
                  </TableCell>
                )}
                <TableCell component="div">
                  <TextField
                    id={`scale_rank_id.${index}`}
                    variant="outlined"
                    value={row['scale_rank_id'.toUpperCase()] || ''}
                    className={classes.input}
                    onChange={handelChange(index, 'scale_rank_id')}
                    disabled={disabled && edit !== index}
                  />
                </TableCell>
                <TableCell component="div">
                  <FormControl variant="outlined" className={classes.input}>
                    <Select
                      value={row['scale_rank_cat'.toUpperCase()] || ''}
                      className={classes.input}
                      onChange={handelChange(index, 'scale_rank_cat')}
                      disabled={disabled && edit !== index}
                    >
                      <MenuItem value="" disabled>
                        Не выбранно
                      </MenuItem>
                      {catData.map((item) => (
                        <MenuItem key={`scale_rank_cat.${index}.${item}`} value={item}>
                          {item}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </TableCell>
                <TableCell component="div">
                  <TextField
                    id={`scale_rank_min.${index}`}
                    variant="outlined"
                    value={row['scale_rank_min'.toUpperCase()] || ''}
                    className={classes.input}
                    InputProps={{
                      type: 'number',
                    }}
                    onChange={handelChange(index, 'scale_rank_min')}
                    disabled={disabled && edit !== index}
                  />
                </TableCell>
                <TableCell component="div">
                  <TextField
                    id={`scale_rank_avg.${index}`}
                    variant="outlined"
                    value={row['scale_rank_avg'.toUpperCase()] || ''}
                    className={classes.input}
                    InputProps={{
                      type: 'number',
                    }}
                    onChange={handelChange(index, 'scale_rank_avg')}
                    disabled={disabled && edit !== index}
                  />
                </TableCell>
                <TableCell component="div">
                  <TextField
                    id={`scale_rank_max.${index}`}
                    variant="outlined"
                    value={row['scale_rank_max'.toUpperCase()] || ''}
                    className={classes.input}
                    InputProps={{
                      type: 'number',
                    }}
                    onChange={handelChange(index, 'scale_rank_max')}
                    disabled={disabled && edit !== index}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {!rows.filter((row) => !row.SYS_SCALE_RANK_ID).length && editable && (
        <Button startIcon={<Add />} className={classes.btn} onClick={handleAdd}>
          {actionText}
        </Button>
      )}
    </div>
  );
}
