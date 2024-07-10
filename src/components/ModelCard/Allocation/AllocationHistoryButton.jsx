import { IconButton, Tooltip } from '@material-ui/core';
import History from '@material-ui/icons/History';
import React from 'react';

const AllocationHistoryButton = ({ data, id, type, handleClick }) => {

  const isDisabled = () => {
    const allocation = data.allocationUsage.find(u => u.ALLOCATION_ID === id);
    return allocation ? allocation[type] === undefined || allocation[type] === null : true;
  };

  return (
    <Tooltip title={ isDisabled() ? 'История изменения недоступна' : 'Показать историю изменения' }>
      <span>
        <IconButton
          onClick={ () => handleClick() }
          style={{ padding: `4px` }}
          disabled={ isDisabled() }>
          <History/>
        </IconButton>
      </span>
    </Tooltip>
  );
};

export default AllocationHistoryButton;
