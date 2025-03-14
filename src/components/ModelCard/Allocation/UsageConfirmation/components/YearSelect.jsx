import { FormControl, MenuItem, Select } from "@material-ui/core";
import { makeStyles } from '@material-ui/core/styles';
import React, { useEffect, useState } from "react";
import { getNow } from "../utils"

const useStyles = makeStyles(() => ({
  root: {
    minWidth: '148px'
  }
}));

const YearSelect = ({ years, onChange }) => {
  const [year, setYear] = useState(getNow().getFullYear());

  const classes = useStyles();

  useEffect(() => {
    onChange(year)
  }, [year])

  return (
    <FormControl variant="outlined"
                 className={ classes.root }>
      <Select
        disabled={ years.length === 1 }
        value={ year }
        onChange={ (e) => {
          setYear(Number(e.target.value))
        } }
      >
        { years.map((item) => (
          <MenuItem key={ `usage_confirmation_by_${ item }` } value={ item }>
            { item }
          </MenuItem>
        )) }
      </Select>
    </FormControl>
  )
};

export default YearSelect;
