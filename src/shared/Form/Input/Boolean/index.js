import { Button, ButtonGroup, Typography } from '@material-ui/core';
import React from 'react';

import useStyles from './styles';

import Hint from '../Hint';
import Label from '../RequireLabel';

const BooleanInput = (props) => {
  const classes = useStyles();
  const { value, disabled } = props;
  return (
    <div>
      <Typography component="div" gutterBottom variant="body2" color="textSecondary" className={classes.header}>
        {disabled ? props.helperText : <Label {...props} />}
      </Typography>
      <div style={{ display: 'flex', width: '100%' }}>
        <div style={{ width: '100%' }}>
          {disabled && (
            <Button className={value ? classes.itemTrue : classes.itemFalse} style={{ minWidth: '100%' }}>
              {value ? 'Да' : 'Нет'}
            </Button>
          )}
          {!disabled && (
            <ButtonGroup classes={{ root: classes.root }}>
              <Button
                className={`${classes.item} ${value && classes.itemTrue}`}
                onClick={() => (disabled ? null : props.onChange({ target: { value: true } }))}
              >
                Да
              </Button>
              <Button
                className={`${classes.item} ${!value && classes.itemFalse}`}
                onClick={() => (disabled ? null : props.onChange({ target: { value: false } }))}
              >
                Нет
              </Button>
            </ButtonGroup>
          )}
          {!disabled && (
            <Typography component="div" gutterBottom variant="caption" color="textSecondary" className={classes.footer}>
              {props.helperText}
            </Typography>
          )}
        </div>
        {props.hint && <Hint title={props.hint} select />}
      </div>
    </div>
  );
};

export default BooleanInput;
