import { Button, Collapse } from '@material-ui/core';
import { ExpandMore, ExpandLess } from '@material-ui/icons';
import { useState } from 'react';

import useStyles from './styles';

import InputField from '../../../../../shared/Form/Input';

const CompletedStep = ({ fields }) => {
  const [show, setShow] = useState(true);
  const classes = useStyles();
  const empty = !fields.filter((f) => f.value.length).length;
  return (
    <>
      {!empty && (
        <Button className={classes.button} onMouseDown={() => setShow((prev) => !prev)}>
          {show ? <ExpandLess /> : <ExpandMore />}
        </Button>
      )}

      <Collapse in={empty || show} timeout="auto" unmountOnExit>
        {fields.map((inputProps) => (
          <InputField
            key={inputProps.id}
            inputProps={{
              ...inputProps,
              value: inputProps.value !== '' ? inputProps.value : 'Значение отсутсвует',
              disabled: true,
              helperText: '',
            }}
          />
        ))}
      </Collapse>
    </>
  );
};

export default CompletedStep;
