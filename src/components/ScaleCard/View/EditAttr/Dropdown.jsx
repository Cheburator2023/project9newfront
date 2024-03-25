import { Chip, Tooltip, IconButton } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { Edit } from '@material-ui/icons';
import React from 'react';

const useStyles = makeStyles((theme) => ({
  element: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    width: '40%',
    opacity: 0.7,
    ...theme.typography.name,
  },
  value: {
    width: '50%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chip: {
    ...theme.typography.body2,
    width: '100%',
    margin: theme.spacing(1),
  },
}));

export function Dropdown({ label, value, id, edited, setEdited, children, editable }) {
  const classes = useStyles();

  return (
    <Tooltip data-test-id="scaleMetaDropdownItem" title={`${label} - ${value}`}>
      <div className={classes.element}>
        <div className={classes.label}>{label}</div>
        <div>:</div>
        <div className={classes.value}>
          {edited.id && edited.id === id ? (
            children
          ) : (
            <>
              <Chip className={classes.chip} label={value} />
              {editable && (
                <IconButton size="small" onClick={() => setEdited({ id, value })}>
                  <Edit size="small" />
                </IconButton>
              )}
            </>
          )}
        </div>
      </div>
    </Tooltip>
  );
}
