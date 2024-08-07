import { FormControl, MenuItem, Select } from "@material-ui/core";
import { makeStyles } from '@material-ui/core/styles';
import React, { useEffect, useState } from "react";

const useStyles = makeStyles(() => ({
  root: {
    minWidth: '148px'
  },
  inputRoot: {
    padding: '16px 12px',
    fontSize: '14px',
    '&.Mui-disabled': {
      background: '#F7F7F7'
    },
  },
}));

const ConfirmSelect = ({ value, disabled, onChange }) => {
  const [confirm, setConfirm] = useState(value);
  const values = [
    {
      label: 'Да',
      value: true
    },
    {
      label: 'Нет',
      value: false
    }
  ]
  const classes = useStyles();

  useEffect(() => {
    onChange(confirm)
  }, [confirm])

  useEffect(() => {
    setConfirm(value)
  }, [value])

  return (
    <FormControl variant="outlined"
                 className={ classes.root }>
      <Select
        disabled={ disabled }
        value={ confirm }
        onChange={ (e) => {
          setConfirm(e.target.value)
        } }
        classes={ {
          root: classes.inputRoot
        } }
        variant="outlined"
      >
        { values.map((item) => (
          <MenuItem key={ `usage_confirmation_by_${ item.value }` } value={ item.value }>
            { item.label }
          </MenuItem>
        )) }
      </Select>
    </FormControl>
  )
};

export default ConfirmSelect;
