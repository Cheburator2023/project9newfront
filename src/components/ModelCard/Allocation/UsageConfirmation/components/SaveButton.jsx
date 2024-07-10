import { Button, CircularProgress } from "@material-ui/core";
import SaveIcon from "@material-ui/icons/Save";
import DoneIcon from "@material-ui/icons/Done";
import React from "react";

const SaveButton = ({ onClick, state, disabled }) => {
  const getIcon = () => {
    switch (state) {
      case 'loading':
        return <CircularProgress size="16px"/>
      case 'saved':
        return <DoneIcon/>
      default:
        return <SaveIcon/>
    }
  }

  const getText = () => {
    switch (state) {
      case 'loading':
        return 'Сохранение'
      case 'saved':
        return 'Сохранено'
      default:
        return 'Сохранить'
    }
  }

  return (
    <Button
      variant="contained"
      color="primary"
      startIcon={ getIcon() }
      style={ { minWidth: '200px', marginLeft: '16px' } }
      disabled={ disabled }
      onClick={ onClick }
    >
      { getText() }
    </Button>
  )
};

export default SaveButton;
