import { IconButton, Tooltip } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { Edit } from '@material-ui/icons';
import React from 'react';

const useStyles = makeStyles((theme) => ({
  root: {
    width: '100%',
  },
  element: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing(1, 0),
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
  split: {
    padding: theme.spacing(0, 1),
  },
}));

export function Text({ label, value, id, edited, setEdited, children, editable }) {
  const classes = useStyles();

  return (
    <Tooltip data-test-id="scaleMetaTextItem" title={`${label} - ${value}`}>
      <div className={classes.element}>
        <div className={classes.label}>{label}</div>
        <div className={classes.split}>:</div>
        <div className={classes.value}>
          {edited.id && edited.id === id ? (
            children
          ) : (
            <>
              <div>{value}</div>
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
