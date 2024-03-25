import { TablePagination } from '@material-ui/core';
import React, { useCallback } from 'react';

function Footer({ count, rowsPerPage, page, setPage, setRowsPerPage, disableFooter }) {
  const handleChangePage = useCallback(
    (_, newPage) => {
      setPage(newPage);
    },
    [setPage],
  );

  const handleChangeRowsPerPage = useCallback(
    (event) => {
      setRowsPerPage(parseInt(event.target.value, 10));
      setPage(0);
    },
    [setPage, setRowsPerPage],
  );

  if (disableFooter) {
    return null;
  }

  return (
    <TablePagination
      rowsPerPageOptions={[5, 10, 25, 50]}
      component="div"
      count={count}
      rowsPerPage={rowsPerPage}
      page={page}
      onPageChange={handleChangePage}
      onRowsPerPageChange={handleChangeRowsPerPage}
    />
  );
}

export { Footer };
