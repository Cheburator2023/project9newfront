import { IconButton, Tooltip } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { FilterList } from '@material-ui/icons';
import React, { useCallback, useState } from 'react';

import { getSortedRows, getFilteredRows } from './helpers';

import Search from '../Search';

const styles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    marginBottom: theme.spacing(3),
  },
  spacer: {
    flex: '1 1 100%',
  },
}));

function Action({
  page,
  rows,
  headers,
  activeSort,
  subAction = '',
  enableFilter,
  disableAction,
  filterAction,
  sortedAndFilteredRows,
  setPage,
  setSortedAndFilteredRows,
}) {
  const classes = styles();
  const [activeSearchString, setActiveSearchString] = useState('');

  const handleSearch = useCallback(
    (newSearchString) => {
      let rowsToFilter = sortedAndFilteredRows;

      // Return rows to the selection in case of deleted search characters
      if (newSearchString.length < activeSearchString.length) {
        rowsToFilter = activeSort.key ? getSortedRows(rows, activeSort) : rows;
      }

      const newFilteredRows = getFilteredRows(rowsToFilter, headers, newSearchString);

      setActiveSearchString(newSearchString);
      setSortedAndFilteredRows(newFilteredRows);

      if (page !== 0) {
        setPage(0);
      }
    },
    [
      activeSearchString.length,
      activeSort,
      headers,
      page,
      rows,
      setPage,
      setSortedAndFilteredRows,
      sortedAndFilteredRows,
    ],
  );

  if (disableAction) {
    return null;
  }

  return (
    <div className={classes.root}>
      <Search handleSearch={handleSearch} />
      <div className={classes.spacer} />
      {enableFilter && (
        <div>
          <Tooltip title="Фильтры">
            <IconButton onClick={filterAction} size="small">
              <FilterList size="small" />
            </IconButton>
          </Tooltip>
        </div>
      )}
      <div>{subAction}</div>
    </div>
  );
}

export { Action };
