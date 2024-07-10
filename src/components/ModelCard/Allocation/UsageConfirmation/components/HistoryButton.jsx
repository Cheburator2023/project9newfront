import { IconButton, Tooltip } from '@material-ui/core';
import History from '@material-ui/icons/History';

const HistoryButton = ({ disabled, handleClick }) => {
  return (
    <Tooltip title={ disabled ? 'История изменения недоступна' : 'Показать историю изменения' }>
      <span>
        <IconButton
          onClick={ handleClick }
          style={ { padding: `4px` } }
          disabled={ disabled }>
          <History/>
        </IconButton>
      </span>
    </Tooltip>
  );
};

export default HistoryButton;
