import { ListItem, ListItemIcon, ListItemText, Checkbox } from '@material-ui/core';
import React from 'react';

const ListItemView = ({ model, handleChangeCallback }) => {
  const [selected, setSelected] = React.useState(false);

  const handleChange = (...args) => {
    setSelected(!selected);
    handleChangeCallback(...args);
  };

  return (
    <ListItem
      key={model.MODEL_ALIAS}
      id={model.MODEL_ALIAS}
      button
      style={{
        background: selected ? 'rgba(10, 40, 150, 0.1)' : '#fff',
      }}
      onMouseDown={() => handleChange(model.MODEL_ID, model.MODEL_ALIAS)}
      divider
    >
      <ListItemIcon>
        <Checkbox id={model.MODEL_ALIAS} checked={selected} />
      </ListItemIcon>
      <ListItemText primary={model.MODEL_NAME} secondary={model.MODEL_ALIAS} />
    </ListItem>
  );
};

export default ListItemView;
