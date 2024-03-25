import { Typography } from '@material-ui/core';
import IconButton from '@material-ui/core/IconButton';
import { Delete } from '@material-ui/icons';
import React from 'react';

import TextInput from '../Link';

const FileLinkInputValue = ({ id, data, onDelete, onChange, pattern, onBlur, errors, touched }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
    {data.type === 'link' && (
      <TextInput
        id={id}
        label="Ссылка"
        value={data.content.name}
        onChange={onChange}
        onBlur={onBlur}
        pattern={pattern}
        errors={errors}
        touched={touched}
      />
    )}
    {data.type !== 'link' && <Typography component="div">{data.content.name}</Typography>}
    {data.type !== 'value' && (
      <IconButton onClick={() => onDelete(null)}>
        <Delete />
      </IconButton>
    )}
  </div>
);

export default FileLinkInputValue;
