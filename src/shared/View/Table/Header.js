import { TableCell, TableHead, TableSortLabel, TableRow, Tooltip } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import React, { useCallback } from 'react';

import { getSortedRows } from './helpers';

const styles = makeStyles((theme) => ({
  root: {
    background: theme.palette.grey[50],
  },
}));

function Header({ name, headers, activeSort, sortedAndFilteredRows, setActiveSort, setSortedAndFilteredRows }) {
  const classes = styles();

  const handleClickOnSort = useCallback(
    (sortKey) => {
      const newActiveSort = {
        key: sortKey,
        direction: 'asc',
      };

      // Change sort direction for same column
      if (sortKey === activeSort.key) {
        newActiveSort.direction = activeSort.direction === 'asc' ? 'desc' : 'asc';
      }

      const newSortedRows = getSortedRows(sortedAndFilteredRows, newActiveSort);

      setActiveSort(newActiveSort);
      setSortedAndFilteredRows(newSortedRows);
    },
    [activeSort.direction, activeSort.key, setActiveSort, setSortedAndFilteredRows, sortedAndFilteredRows],
  );

  return (
    <TableHead>
      <TableRow
        classes={{
          root: classes.root,
        }}
      >
        {headers.map(({ key, title, disableSort = false }) => {
          const isSortActive = activeSort.key === key;

          return (
            <TableCell key={`table.header.${key}.${name}`}>
              <Tooltip title={title}>
                <TableSortLabel
                  hideSortIcon={disableSort}
                  active={isSortActive}
                  direction={isSortActive ? activeSort.direction : 'asc'}
                  onClick={() => !disableSort && handleClickOnSort(key)}
                >
                  {title}
                </TableSortLabel>
              </Tooltip>
            </TableCell>
          );
        })}
      </TableRow>
    </TableHead>
  );
}

export { Header };
