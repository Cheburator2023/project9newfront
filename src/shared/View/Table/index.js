import { Table as MTable, TableContainer, Paper } from '@material-ui/core';
import React, { useState, useMemo, useEffect } from 'react';

import { Action } from './Action';
import { Content } from './Content';
import { Footer } from './Footer';
import { Header } from './Header';
import { getSortedRows } from './helpers';
import { TableGroups } from './TableGroups';

function Table({
  name,
  rows = [],
  headers,
  rowsPerPageDefault = 5,
  subAction,
  groups,
  groupsValue,
  groupsLabel,
  setGroup,
  enableFilter,
  disableAction,
  disableFooter,
  disableGroups,
  rowComponent = () => ({ component: 'div' }),
  filterAction = () => {},
  sortCol = 0,
  sortDirection = 'desc',
}) {
  const [sortedAndFilteredRows, setSortedAndFilteredRows] = useState([]);

  const [activeSort, setActiveSort] = useState({
    key: headers[sortCol]?.key,
    direction: sortDirection,
  });

  useEffect(() => {
    const newSortedAndFilteredRows = getSortedRows(rows, activeSort);

    setSortedAndFilteredRows(newSortedAndFilteredRows);
  }, [rows]);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(rowsPerPageDefault);

  const pageRows = useMemo(() => {
    if (disableFooter) {
      return sortedAndFilteredRows;
    }

    return sortedAndFilteredRows?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [page, rowsPerPage, sortedAndFilteredRows, activeSort]);

  return (
    <div>
      <Action
        page={page}
        rows={rows}
        headers={headers}
        subAction={subAction}
        activeSort={activeSort}
        enableFilter={enableFilter}
        disableAction={disableAction}
        filterAction={filterAction}
        sortedAndFilteredRows={sortedAndFilteredRows}
        setPage={setPage}
        setSortedAndFilteredRows={setSortedAndFilteredRows}
      />
      {!disableGroups && groups && (
        <TableGroups groupsLabel={groupsLabel} groups={groups} values={groupsValue} setValue={setGroup} />
      )}
      <TableContainer component={Paper}>
        <MTable>
          <Header
            name={name}
            headers={headers}
            activeSort={activeSort}
            sortedAndFilteredRows={sortedAndFilteredRows}
            setActiveSort={setActiveSort}
            setSortedAndFilteredRows={setSortedAndFilteredRows}
          />
          <Content name={name} pageRows={pageRows} rowComponent={rowComponent} headers={headers} />
        </MTable>
      </TableContainer>
      <Footer
        page={page}
        rowsPerPage={rowsPerPage}
        disableFooter={disableFooter}
        count={sortedAndFilteredRows.length}
        setPage={setPage}
        setRowsPerPage={setRowsPerPage}
      />
    </div>
  );
}

export { Table };
