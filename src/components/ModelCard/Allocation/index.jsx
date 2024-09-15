import 'react-datepicker/dist/react-datepicker.css';

import { useMutation, useQuery } from '@apollo/client';
import {
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Button
} from '@material-ui/core';
import InfoIcon from "@material-ui/icons/InfoOutlined";
import SaveIcon from "@material-ui/icons/Save";

import React, { useContext, useEffect, useMemo, useState } from "react";

import UsageConfirmation from "./UsageConfirmation"
import AllocationHistory from './AllocationHistory';
import AllocationHistoryButton from './AllocationHistoryButton';

import { UPDATE_ALLOCATION_USAGE } from './mutations';
import { GET_ALLOCATIONS } from './queries';
import { allocationBaseStyles as useStyles } from './styles';

import { UserContext } from "../../AppLayout/Layout/UserContext";

const Allocation = ({ model_id, users, model_alias }) => {
  const [allocations, setAllocations] = useState();
  const [allocationUsage, setAllocationUsage] = useState();
  const [allocationUsageInitial, setAllocationUsageInitial] = useState();
  const [openAllocationUsageHist, setOpenAllocationUsageHist] = useState(null);
  const [lastChangedRow, setLastChangedRow] = useState(null);
  const [isChanged, setIsChanged] = useState(false);
  const [error, setError] = useState(null);
  const classes = useStyles({ error });

  const currentUser = useContext(UserContext);

  const canEdit = useMemo(
    () => {
      if (!users.length) {
        return false
      }
      const allowedGroups = ['ds_lead', 'business_customer']
      const index = users.findIndex(user => user.username === currentUser.preferred_username && allowedGroups.includes(user.role))

      return index !== -1
    },
    [currentUser, users],
  );

  const canConfirm = useMemo(
    () => {
      if (!users.length) {
        return false
      }
      const allowedGroups = ['ds', 'ds_lead']
      const index = users.findIndex(user => user.username === currentUser.preferred_username && allowedGroups.includes(user.role))

      return index !== -1
    },
    [currentUser, users],
  );

  const isNumberKey = (event) => {
    const charCode = event.which || event.keyCode;

    // Набор ключей, которые мы хотим заблокировать
    const invalidKeys = [
      189, // -
      188, // ,
      187, // +
      69,  // E
      190, // .
      191  // /
    ];

    if (invalidKeys.includes(charCode)) {
      event.preventDefault();
    }
  };

  const updateUsage = ({ ALLOCATION_ID, PERCENTAGE, COMMENT }) => {
    setLastChangedRow(ALLOCATION_ID);

    setAllocationUsage(prevState => {
      const initialUsage = allocationUsageInitial.find((initialUsage) => initialUsage.ALLOCATION_ID === ALLOCATION_ID);
      const usageIndex = prevState.findIndex(usage => usage.ALLOCATION_ID === ALLOCATION_ID);

      const updateFields = {};

      if (PERCENTAGE !== undefined) {
        updateFields.PERCENTAGE = PERCENTAGE;
      }

      if (COMMENT !== undefined) {
        updateFields.COMMENT = COMMENT;
      }

      if (usageIndex !== -1) {
        const updatedUsage = { ...prevState[usageIndex], ...updateFields };

        if (PERCENTAGE === 0 && initialUsage?.PERCENTAGE === undefined) {
          delete updatedUsage.PERCENTAGE;
        }

        if (COMMENT === '' && initialUsage?.COMMENT === undefined) {
          delete updatedUsage.COMMENT;
        }

        if (Object.keys(updatedUsage).length === 1) {
          return prevState.filter((usage, index) =>
            index !== usageIndex
          )
        }

        return prevState.map((usage, index) =>
          index === usageIndex ? updatedUsage : usage
        );
      }

      return [...prevState, { ALLOCATION_ID, ...updateFields }];
    });
  };


  const { data, refetch, loading } = useQuery(GET_ALLOCATIONS, {
    variables: {
      model_id
    }
  });

  const [updateAllocationUsage] = useMutation(UPDATE_ALLOCATION_USAGE, {
    onCompleted: () => refetch(),
  });

  useEffect(() => {
    if (!allocationUsage) {
      return
    }

    setIsChanged(JSON.stringify(allocationUsage) !== JSON.stringify(allocationUsageInitial))

    const allocationSum = allocationUsage
      .reduce((sum, usage) => sum + usage.PERCENTAGE, 0);
    const initialAllocationSum = allocationUsageInitial
      .reduce((sum, usage) => sum + usage.PERCENTAGE, 0);

    // Проверяем, если новый процент не равен 100% по всем ГБЛ
    if (allocationSum !== initialAllocationSum && allocationSum !== 100) {
      setError({
        message: 'Общая сумма процентного соотношения по всем ГБЛ должна равняться 100'
      });
    } else {
      setError(null);
    }
  }, [allocationUsage])

  useEffect(() => {
    if (data) {
      setAllocations(data.allocations)
      setAllocationUsage(data.allocationUsage)
      setAllocationUsageInitial(data.allocationUsage)
    }
  }, [data, loading]);

  const resetForm = () => {
    setAllocationUsage(data.allocationUsage);
  }

  const saveForm = () => {
    const forUpdate = []
    allocationUsage.forEach((usage) => {
      const obj = {}
      const initialUsage = allocationUsageInitial.find((initialUsage) => initialUsage.ALLOCATION_ID === usage.ALLOCATION_ID)

      if (usage.PERCENTAGE !== initialUsage?.PERCENTAGE) {
        obj.PERCENTAGE = usage.PERCENTAGE
      }

      if (usage.COMMENT !== initialUsage?.COMMENT) {
        obj.COMMENT = usage.COMMENT
      }

      if (Object.keys(obj).length) {
        forUpdate.push({
          ...obj,
          ALLOCATION_ID: usage.ALLOCATION_ID
        })
      }
    });

    if (forUpdate.length) {
      updateAllocationUsage({
        variables: {
          model_id,
          data: forUpdate
        }
      })
    }
  }

  if (!allocations || !allocationUsage) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <AllocationHistory open={ openAllocationUsageHist } handleClose={ () => setOpenAllocationUsageHist(null) }/>
      <ListItem
        component={ Paper }
        classes={ {
          root: classes.root,
        } }
      >
        <ListItemIcon>
          <InfoIcon className={ classes.svg }/>
        </ListItemIcon>
        <ListItemText
          primary="Правило аллокации"
          secondary={ !error ? 'Укажите процентное распределение на Заказчиках каких блоков применяется модель' : error.message }
          classes={ {
            primary: classes.textPrimary,
            secondary: classes.textSecondary,
          } }
        />
      </ListItem>

      <TableContainer component="div">
        <Table component="div">
          <TableHead component="div">
            <TableRow component="div" className={ classes.header }>
              <TableCell component="div" style={ { width: '12%' } }>
                Название ГБЛ
              </TableCell>
              <TableCell component="div" style={ { width: '12%' } }>
                Процентное соотношение
              </TableCell>
              <TableCell component="div" style={ { width: '3%' } }>
                <div/>
              </TableCell>
              <TableCell component="div" style={ { width: '70%' } }>
                Комментарий (Максимальное количество символов: 250)
              </TableCell>
              <TableCell component="div" style={ { width: '3%' } }>
                <div/>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody component="div">
            {
              allocations.map(({ ALLOCATION_ID, ALLOCATION_NAME }) => {
                const allocationData = allocationUsage.find(u => u.ALLOCATION_ID === ALLOCATION_ID) || {};
                const { PERCENTAGE: rawPercentage = '', COMMENT: rawComment = '', USAGE_ID = '' } = allocationData;

                const PERCENTAGE = rawPercentage === null ? '' : rawPercentage;
                const COMMENT = rawComment === null ? '' : rawComment;

                return (
                  <TableRow component="div" key={ `table.row.${ ALLOCATION_ID }` }>
                    <TableCell component="div">
                      <div>
                        <TextField
                          variant="outlined"
                          value={ ALLOCATION_NAME }
                          classes={ {
                            root: classes.inputRoot
                          } }
                          disabled
                          fullWidth
                        />
                      </div>
                    </TableCell>
                    <TableCell component="div">
                      <TextField
                        type="number"
                        variant="outlined"
                        value={ PERCENTAGE }
                        placeholder="--"
                        inputProps={ {
                          min: 0,
                          max: 100,
                          step: 10
                        } }
                        error={ error && ALLOCATION_ID === lastChangedRow }
                        classes={ {
                          root: classes.inputRoot
                        } }
                        disabled={ !canEdit }
                        fullWidth
                        onKeyDown={ isNumberKey }
                        onChange={ (e) => updateUsage({ ALLOCATION_ID, PERCENTAGE: Number(e.target.value) }) }
                      />
                    </TableCell>
                    <TableCell
                      component="div"
                      className="helper-cell"
                      classes={ {
                        root: classes.cellRoot
                      } }
                    >
                      <AllocationHistoryButton
                        data={ data }
                        id={ ALLOCATION_ID }
                        type='PERCENTAGE'
                        handleClick={ () => setOpenAllocationUsageHist({ usage_id: USAGE_ID, field: 'percentage' }) }
                      />
                    </TableCell>
                    <TableCell component="div">
                      <TextField
                        value={ COMMENT }
                        variant="outlined"
                        placeholder="Текст комментария"
                        classes={ {
                          root: classes.inputRoot
                        } }
                        disabled={ !canEdit }
                        fullWidth
                        onChange={ (e) => updateUsage({ ALLOCATION_ID, COMMENT: e.target.value }) }
                      />
                    </TableCell>
                    <TableCell
                      component="div"
                      className="helper-cell"
                      classes={ {
                        root: classes.cellRoot
                      } }
                    >
                      <AllocationHistoryButton
                        data={ data }
                        id={ ALLOCATION_ID }
                        type='COMMENT'
                        handleClick={ () => setOpenAllocationUsageHist({ usage_id: USAGE_ID, field: 'comment' }) }
                      />
                    </TableCell>
                  </TableRow>
                );
              })
            }
          </TableBody>
        </Table>
      </TableContainer>
      <div style={ { display: 'flex', justifyContent: 'flex-end', margin: '20px 0' } }>
        <Button variant="outlined" color="primary" onClick={ resetForm } style={ { minWidth: '200px' } } disabled={ !isChanged || error }>
          Отмена
        </Button>
        <Button variant="contained" color="primary" startIcon={ <SaveIcon/> } onClick={ saveForm }
                style={ { minWidth: '200px', marginLeft: '16px' } } disabled={ !isChanged || error }>
          Сохранить
        </Button>
      </div>
      <UsageConfirmation model_id={ model_id } model_alias={ model_alias } editable={ canConfirm }/>
    </>
  )
}

export default Allocation;
