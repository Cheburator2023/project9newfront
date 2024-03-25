import React from 'react';
import Select, { components, createFilter } from 'react-select';
import { FixedSizeList as List } from 'react-window';

import useStyles from './styles';

const formatOptionLabel = ({ nestingValues = [], label }) => (
  <div style={{ display: 'flex' }}>
    {nestingValues.length ? (
      <div style={{ marginRight: '10px', color: '#ccc' }}>{nestingValues.join(' - ')}</div>
    ) : null}
    <div>{label}</div>
  </div>
);

const itemListHeight = 35;
const maxLengthOfVisibleOptions = 7;
const offset = 5;

const getListHeight = (optionsLength) => {
  const visibleOptionsCount = optionsLength >= maxLengthOfVisibleOptions ? maxLengthOfVisibleOptions : optionsLength;

  return visibleOptionsCount * itemListHeight + offset;
};

const MenuList = ({ options, children, getValue }) => {
  const [value] = getValue();
  const initialOffset = options.indexOf(value) * itemListHeight;
  const listHeight = getListHeight(children.length);

  return (
    <List height={listHeight} itemCount={children.length} itemSize={itemListHeight} initialScrollOffset={initialOffset}>
      {({ index, style }) => <div style={{ ...style, overflow: 'hidden' }}>{children[index]}</div>}
    </List>
  );
};

const MultiValueLabel = ({ children, ...props }) => (
  <components.MultiValueLabel {...props}>{props.data.label}</components.MultiValueLabel>
);

export function InputSearchSelect({
  id,
  selectedOption,
  setSelectedOption,
  options,
  loadingMessage = 'Загрузка...',
  placeholder,
  label: labelText,
  key,
  getOptionLabel,
  isMulti = false,
  isLoading = false,
  isDisabled = false,
}) {
  const classes = useStyles();

  return (
    <label htmlFor={id}>
      <span className={classes.label}>{labelText}</span>
      <Select
        id={id}
        key={key}
        isClearable
        filterOption={createFilter({ ignoreAccents: false })}
        formatOptionLabel={formatOptionLabel}
        components={{ MenuList, MultiValueLabel }}
        defaultValue={selectedOption}
        placeholder={placeholder}
        loadingMessage={() => loadingMessage}
        isDisabled={isDisabled}
        onChange={setSelectedOption}
        options={options}
        isMulti={isMulti}
        isLoading={isLoading}
        getOptionLabel={getOptionLabel}
        closeMenuOnSelect={!isMulti}
      />
    </label>
  );
}
