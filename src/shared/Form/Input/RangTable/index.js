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
import { makeStyles } from '@material-ui/core/styles';
import { Add, Delete } from '@material-ui/icons';
import React, { useState } from 'react';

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
}));

const TableInput = (props) => {
  const { value, disabled, onChange } = props;

  const classes = styles();

  const [rows, setRow] = useState(value);

  const handleAdd = () => {
    const newRow = {};

    if (rows.length)
      newRow['scale_rank_min'.toUpperCase()] = rows[rows.length - 1]['scale_rank_max'.toUpperCase()] || '';

    const newRows = rows.concat([newRow]);
    onChange({ target: { value: newRows } });
    setRow(newRows);
  };

  const handleDelete = (index) => () => {
    const newRows = rows.filter((r, i) => i !== index);
    onChange({ target: { value: newRows } });
    setRow(newRows);
  };

  const handelChange = (index, key) => (e) => {
    let val = e.target.value;
    if (['scale_rank_min', 'scale_rank_avg', 'scale_rank_max'].includes(key)) {
      const [c, f] = val.toString().split('.');
      if (f && f.toString().length > 2) val = `${c}.${f.toString().slice(0, 2)}`;
    }
    const newRows = rows.map((row, i) => (i === index ? { ...row, [key.toUpperCase()]: val } : row));
    onChange({ target: { value: newRows } });
    setRow(newRows);
  };

  return (
    <div>
      <TableContainer component="div">
        <Table component="div">
          <TableHead component="div">
            <TableRow component="div" className={classes.header}>
              {!disabled && (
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
              <TableRow component="div" key={`table.input.row.${index}`}>
                {!disabled && (
                  <TableCell padding="checkbox" component="div">
                    <IconButton size="small" onClick={handleDelete(index)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                )}
                <TableCell component="div">
                  <TextField
                    id={`scale_rank_id.${index}`}
                    variant="outlined"
                    value={row['scale_rank_id'.toUpperCase()] || ''}
                    className={classes.input}
                    onChange={handelChange(index, 'scale_rank_id')}
                    disabled={disabled}
                  />
                </TableCell>
                <TableCell component="div">
                  <FormControl variant="outlined" className={classes.input}>
                    <Select
                      value={row['scale_rank_cat'.toUpperCase()] || ''}
                      className={classes.input}
                      onChange={handelChange(index, 'scale_rank_cat')}
                      disabled={disabled}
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
                    InputProps={{
                      type: 'number',
                    }}
                    value={row['scale_rank_min'.toUpperCase()] || ''}
                    className={classes.input}
                    onChange={handelChange(index, 'scale_rank_min')}
                    disabled={disabled}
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
                    disabled={disabled}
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
                    disabled={disabled}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {!disabled && (
        <Button startIcon={<Add />} className={classes.btn} onClick={handleAdd}>
          {actionText}
        </Button>
      )}
    </div>
  );
};

export default TableInput;
