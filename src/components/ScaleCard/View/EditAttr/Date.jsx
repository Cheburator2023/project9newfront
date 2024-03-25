import { Tooltip, IconButton } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { Edit } from '@material-ui/icons';
import moment from 'moment';
import React from 'react';

const useStyles = makeStyles((theme) => ({
  element: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing(1),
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
}));

export function Date({ label, value, id, edited, setEdited, children, editable }) {
  const classes = useStyles();

  return (
    <Tooltip data-test-id="scaleMetaDateItem" title={`${label} - ${value}`}>
      <div className={classes.element}>
        <div className={classes.label}>{label}</div>
        <div>:</div>
        <div className={classes.value}>
          {edited.id && edited.id === id ? (
            children
          ) : (
            <>
              <div>{moment(value).format('DD MMMM Y').toString()}</div>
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
