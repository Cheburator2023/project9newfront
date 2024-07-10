import React, { useEffect, useState } from "react";
import { IconButton, InputAdornment, OutlinedInput } from "@material-ui/core";
import DateRange from "@material-ui/icons/DateRange";
import { DatePicker } from "../../../../../shared/Form/Input/Datepicker";
import { makeStyles } from "@material-ui/core/styles";
import { getStartOfQuarter, getEndOfQuarter } from "../utils"

const useStyles = makeStyles(() => ({
  outlinedInput: {
    fontSize: '14px',
    '&.Mui-disabled': {
      background: '#F7F7F7'
    },
    '& .MuiOutlinedInput-input': {
      padding: '16px 0 16px 12px'
    }
  },
  outlinedInputAdornmentEnd: {
    paddingRight: 0
  },
  adornmentRoot: {
    marginLeft: 0
  },
  iconButtonRoot: {
    padding: '6px',
    margin: '6px'
  },
}));

const DateInput = ({ confirmation_date, quarter, disabled, onChange }) => {
  const [date, setDate] = useState();

  useEffect(() => {
    if (date) {
      onChange(date)
    }
  }, [date])

  const getMaxDate = (quarter, year) => {
    const endOfQuarter = getEndOfQuarter(quarter, year)
    const currentDate = new Date();

    return endOfQuarter > currentDate ? currentDate : endOfQuarter
  }

  const classes = useStyles();

  const CustomInput = React.forwardRef((props, ref) => {
    return (
      <OutlinedInput
        disabled={ disabled }
        ref={ ref }
        value={ props.value || '' }
        classes={ {
          root: classes.outlinedInput,
          adornedEnd: classes.outlinedInputAdornmentEnd
        } }
        fullWidth
        endAdornment={
          <InputAdornment position="end" classes={ {
            root: classes.adornmentRoot
          } }>
            <IconButton
              disabled={ disabled }
              onClick={ props.onClick } classes={ {
              root: classes.iconButtonRoot
            } }>
              <DateRange/>
            </IconButton>
          </InputAdornment>
        }
      />
    )
  });

  return (
    <DatePicker disabled={ disabled }
                showIcon
                minDate={ getStartOfQuarter(quarter, new Date().getFullYear()) }
                maxDate={ getMaxDate(quarter, new Date().getFullYear()) }
                selected={ confirmation_date ? Date.parse(confirmation_date) : confirmation_date }
                customInput={ <CustomInput/> }
                onChange={ setDate }/>
  )
};

export default DateInput;
