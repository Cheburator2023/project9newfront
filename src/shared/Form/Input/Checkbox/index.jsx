import { Checkbox as MCheckbox } from '@material-ui/core';
import React from 'react';

export function Checkbox({ id, label, isDisabled = false, checked, onChange }) {
  return (
    <label style={{ cursor: 'pointer' }} htmlFor={id}>
      {label}
      <MCheckbox id={id} disabled={isDisabled} checked={checked} onChange={onChange} />
    </label>
  );
}
