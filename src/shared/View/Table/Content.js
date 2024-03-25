import { TableCell, TableBody, TableRow } from '@material-ui/core';
import { makeStyles, alpha } from '@material-ui/core/styles';
import React from 'react';

import camelize from '../../../utils/camelize/camelize';

const styles = makeStyles((theme) => ({
  row: {
    cursor: 'pointer',
    textDecoration: 'none',
  },
  odd: {
    background: alpha(theme.palette.primary.main, 0.1),
  },
  cell: {
    maxWidth: 300,
    overflow: 'hidden',
  },
}));

function Content({ name, headers, pageRows, rowComponent }) {
  const classes = styles();

  return (
    <TableBody>
      {pageRows?.map((row, index) => (
        <TableRow
          key={`table.body.row.${index}.${name}`}
          {...rowComponent(row)}
          className={`${classes.row} ${index % 2 && classes.odd}`}
          hover
        >
          {headers.map(({ key }) => (
            <TableCell
              key={`table.body.row.${index}.${key}.${name}`}
              data-test-id={camelize(key)}
              classes={{
                root: classes.cell,
              }}
              className={row[key]?.styles}
            >
              {row[key]?.displayValue ?? row[key].value}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  );
}

export { Content };
