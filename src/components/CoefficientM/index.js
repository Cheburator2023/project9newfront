import { Button } from '@material-ui/core';
import moment from 'moment';
import React, { useMemo, useState, useContext } from 'react';
import useSWR from 'swr';

import { headers, editBtnConfig } from './config';
import EditCoefficient from './EditCoefficient';
import query from './query';
import makeStyles from './styles';

import { Table } from '../../shared/View/Table';

import { UserContext } from '../AppLayout/Layout/UserContext';

const userGroupsCheck = (config, groups) => {
  const { allow, disable } = config;

  let check = true;

  if (allow) check = allow.some((r) => groups.includes(r));
  if (disable) check = check && !disable.some((r) => groups.includes(r));

  return check;
};

const CoefficientM = () => {
  const classes = makeStyles();
  const user = useContext(UserContext);

  const [openEditCoefficient, setOpenEditCoefficient] = useState(null);

  const { data, mutate } = useSWR([query]);

  const tableRows = useMemo(() => {
    if (data?.MCoefficients) {
      return data.MCoefficients.map(({ AUTHOR, VALUE, EFFECTIVE_FROM }) => ({
        author: {
          value: AUTHOR,
        },
        value: {
          value: VALUE,
        },
        effective_from: {
          value: EFFECTIVE_FROM.timestampt,
          displayValue: EFFECTIVE_FROM.dateFormatted,
        },
      }));
    }
  }, [data]);

  const coefficientToEdit = useMemo(() => {
    if (data?.MCoefficients) {
      return [...data.MCoefficients].sort(
        (a, b) =>
          moment(b.EFFECTIVE_FROM.timestampt, 'YYYY-MM-DDTHH:mm:ss.SSSZ') -
          moment(a.EFFECTIVE_FROM.timestampt, 'YYYY-MM-DDTHH:mm:ss.SSSZ'),
      )[0];
    }
  }, [data]);

  if (!data) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className={classes.btns}>
        {user.groups && userGroupsCheck(editBtnConfig, user.groups) && (
          <Button variant="contained" color="primary" onClick={() => setOpenEditCoefficient(!!data)}>
            Изменить коэффициент М
          </Button>
        )}
      </div>
      <EditCoefficient
        open={openEditCoefficient}
        data={coefficientToEdit}
        handleClose={() => setOpenEditCoefficient(null)}
        handleSuccessEdit={() => mutate()}
      />
      <Table
        name="coefficient_m"
        headers={headers}
        rows={tableRows}
        rowsPerPageDefault={10}
        sortCol={0}
        sortDirection="desc"
        disableAction
      />
    </>
  );
};

export default CoefficientM;
