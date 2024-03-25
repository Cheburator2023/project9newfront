import moment from 'moment';
import React, { useState, useEffect } from 'react';

import { ModelDateBlock } from './ModelDateBlock';

import useStyles from './styles';

import { Checkbox } from '../../../shared/Form/Input/Checkbox';
import { InputSearchSelect } from '../../../shared/Form/Input/InputSearchSelect';

import { useArtefact } from '../useArtefact';
import { useKeycloakUsers } from '../useKeycloakUsers';
import { useModels } from '../useModels';

const getArtefactValueId = (option) => option.id;
const formatDate = (date) => (date ? moment(date).format('YYYY-MM-DD') : '');

export function Params({ onChange }) {
  const classes = useStyles();

  // Models operations dates
  const [modelInitDate, setModelInitDate] = useState([null, null]);
  const [modelRemovalDate, setModelRemovalDate] = useState([null, null]);
  const [modelUpdateDate, setModelUpdateDate] = useState([null, null]);
  const [spicificDateUnloading, setSpicificDateUnloading] = useState(null);
  const [onlyProdModels, setOnlyProdModels] = useState(false);
  const [spicificDateUnloadingFlag, setSpicificDateUnloadingFlag] = useState(false);

  // Models
  const { modelsList, loading: loadingModels } = useModels();
  const [selectedModelOption, setSelectedModelOption] = useState(null);

  // Business customers
  const { usersList: businessCustomersUsersList, loading: loadingUsers } = useKeycloakUsers(['business_customer']);
  const [selectedBCUserOptions, setSelectedBCUserOptions] = useState([]);

  // DS Departments
  const { artefactOptionsList: departmentsList, loading: loadingDepartments } = useArtefact(7);
  const [selectedDSDepartmentsOptions, setSelectedDSDepartmentsOptions] = useState([]);

  /* Task executers NOTE: temporary commented, waiting for database updates
    const departmentGroups = selectedDSDepartmentsOptions.map(({ label }) => label);
    const { usersList: taskExecutersUsersList, loading: loadingTaskExecuters } = useKeycloakUsers(departmentGroups);
    const [selectedTaskExecuterOptions, setSelectedTaskExecuterOptions] = useState([]);
  */

  // Products
  const { artefactOptionsList: productsList, loading: loadingProducts } = useArtefact(57);
  const [selectedProductsOptions, setSelectedProductsOptions] = useState([]);

  // Developing model reasons
  const { artefactOptionsList: developingModelReasonsList, loading: loadingDevelopingModelReasons } = useArtefact(69);
  const [selectedDevelopingModelReasonsOptions, setSelectedDevelopingModelReasonsOptions] = useState([]);

  // Group companies
  const { artefactOptionsList: groupCompaniesList, loading: loadingGroupCompanies } = useArtefact(73);
  const [selectedGroupCompaniesOptions, setSelectedGroupCompaniesOptions] = useState([]);

  // Model types
  const { artefactOptionsList: modelTypesList, loading: loadingModelTypes } = useArtefact(173);
  const [selectedModelTypesOptions, setSelectedModelTypesOptions] = useState([]);

  // Significance validity
  const { artefactOptionsList: significanceValidityList, loading: loadingSignificanceValidity } = useArtefact(67);
  const [selectedSignificanceValidityOptions, setSelectedSignificanceValidityOptions] = useState([]);

  // AutoML models
  const [includesAutoMlModels, setIncludesAutoMlModels] = useState(false);

  /* NOTE: temporary commented, waiting for database updates
    const handleSelectDepartmentOption = useCallback(
      (newDepartmentOptions) => {
        if (!newDepartmentOptions.length || newDepartmentOptions.length < selectedDSDepartmentsOptions.length) {
          setSelectedTaskExecuterOptions([]);
        }

        setSelectedDSDepartmentsOptions(newDepartmentOptions);
      },
      [setSelectedTaskExecuterOptions, setSelectedDSDepartmentsOptions, selectedDSDepartmentsOptions],
    );
  */

  useEffect(() => {
    onChange({
      model_int_date_from: formatDate(modelInitDate[0]),
      model_int_date_to: formatDate(modelInitDate[1]),
      model_removal_date_from: formatDate(modelRemovalDate[0]),
      model_removal_date_to: formatDate(modelRemovalDate[1]),
      model_update_date_from: formatDate(modelUpdateDate[0]),
      model_update_date_to: formatDate(modelUpdateDate[1]),
      spicific_date_unloading: formatDate(spicificDateUnloading),
      includes_automl_models: includesAutoMlModels ? '1' : '0',
      only_prod_models: onlyProdModels ? '1' : '0',
      model_tmpl: selectedModelOption?.label,
      cust_tmpl: selectedBCUserOptions.map(getArtefactValueId),
      model_priority_template: selectedSignificanceValidityOptions.map(getArtefactValueId),
      model_type_id_filter: selectedModelTypesOptions.map(getArtefactValueId),
      company_group_id_filter: selectedGroupCompaniesOptions.map(getArtefactValueId),
      product_and_scope_id_filter: selectedProductsOptions.map(getArtefactValueId),
      model_developing_reasons: selectedDevelopingModelReasonsOptions.map(getArtefactValueId),
      model_ds_departments: selectedDSDepartmentsOptions.map(getArtefactValueId),
    });
  }, [
    modelInitDate,
    modelRemovalDate,
    modelUpdateDate,
    includesAutoMlModels,
    spicificDateUnloading,
    onlyProdModels,
    selectedModelOption,
    selectedBCUserOptions,
    selectedProductsOptions,
    selectedModelTypesOptions,
    selectedDSDepartmentsOptions,
    selectedGroupCompaniesOptions,
    selectedSignificanceValidityOptions,
    selectedDevelopingModelReasonsOptions,
  ]);

  return (
    <div className={classes.container}>
      <ModelDateBlock
        modelInitDate={modelInitDate}
        modelRemovalDate={modelRemovalDate}
        modelUpdateDate={modelUpdateDate}
        onlyProdModels={onlyProdModels}
        spicificDateUnloading={spicificDateUnloading}
        spicificDateUnloadingFlag={spicificDateUnloadingFlag}
        setSpicificDateUnloadingFlag={setSpicificDateUnloadingFlag}
        setSpicificDateUnloading={setSpicificDateUnloading}
        setOnlyProdModels={setOnlyProdModels}
        setModelInitDate={setModelInitDate}
        setModelRemovalDate={setModelRemovalDate}
        setModelUpdateDate={setModelUpdateDate}
      />
      <div className={classes.input}>
        <InputSearchSelect
          label="Название Модели / Алгоритма"
          placeholder="Выберите название Модели / Алгоритма"
          loadingMessage="Идёт загрузка моделей..."
          isLoading={loadingModels}
          options={modelsList}
          selectedOption={selectedModelOption}
          setSelectedOption={setSelectedModelOption}
        />
      </div>
      <div className={classes.input}>
        <InputSearchSelect
          label="Имя бизнес-заказчика"
          placeholder="Выберите имя бизнес-заказчика"
          loadingMessage="Идёт загрузка пользователей..."
          isMulti
          isLoading={loadingUsers}
          options={businessCustomersUsersList}
          selectedOption={selectedBCUserOptions}
          setSelectedOption={setSelectedBCUserOptions}
        />
      </div>
      <div className={classes.input}>
        <InputSearchSelect
          label="Стрим-исполнитель"
          placeholder="Выберите стрим-исполнитель модели"
          loadingMessage="Идёт загрузка департаментов..."
          isMulti
          isLoading={loadingDepartments}
          options={departmentsList}
          selectedOption={selectedDSDepartmentsOptions}
          setSelectedOption={setSelectedDSDepartmentsOptions}
        />
      </div>
      {/* <div className={classes.input}>
        <InputSearchSelect
          key={selectedTaskExecuterOptions?.[0]}
          label="Исполнитель задачи"
          placeholder="Выберите исполнителя задачи"
          loadingMessage="Идёт загрузка исполнителей..."
          isMulti
          isDisabled={!selectedDSDepartmentsOptions.length}
          isLoading={loadingTaskExecuters}
          options={taskExecutersUsersList}
          selectedOption={selectedTaskExecuterOptions}
          setSelectedOption={setSelectedTaskExecuterOptions}
        />
      </div> */}
      <div className={classes.input}>
        <InputSearchSelect
          label="Продукт и область применения"
          placeholder="Выберите продукт и область применения"
          loadingMessage="Идёт загрузка параметров..."
          isMulti
          isLoading={loadingProducts}
          options={productsList}
          selectedOption={selectedProductsOptions}
          setSelectedOption={setSelectedProductsOptions}
        />
      </div>
      <div className={classes.input}>
        <InputSearchSelect
          label="Основание для разработки"
          placeholder="Выберите основание для разработки"
          loadingMessage="Идёт загрузка параметров..."
          isMulti
          isLoading={loadingDevelopingModelReasons}
          options={developingModelReasonsList}
          selectedOption={selectedDevelopingModelReasonsOptions}
          setSelectedOption={setSelectedDevelopingModelReasonsOptions}
        />
      </div>
      <div className={classes.input}>
        <InputSearchSelect
          label="Компания группы"
          placeholder="Выберите компанию группы"
          loadingMessage="Идёт загрузка параметров..."
          isMulti
          isLoading={loadingGroupCompanies}
          options={groupCompaniesList}
          selectedOption={selectedGroupCompaniesOptions}
          setSelectedOption={setSelectedGroupCompaniesOptions}
        />
      </div>
      <div className={classes.input}>
        <InputSearchSelect
          label="Тип классификация / модели"
          placeholder="Выберите тип модели"
          loadingMessage="Идёт загрузка типов модели..."
          isMulti
          isLoading={loadingModelTypes}
          options={modelTypesList}
          selectedOption={selectedModelTypesOptions}
          setSelectedOption={setSelectedModelTypesOptions}
        />
      </div>
      <div className={classes.input}>
        <InputSearchSelect
          label="Уровень значимости модели"
          placeholder="Выберите уровень значимости модели"
          loadingMessage="Идёт загрузка параметров значимости..."
          isMulti
          isLoading={loadingSignificanceValidity}
          options={significanceValidityList}
          selectedOption={selectedSignificanceValidityOptions}
          setSelectedOption={setSelectedSignificanceValidityOptions}
        />
      </div>
      <div className={classes.input}>
        <Checkbox
          label="Добавить в отчёт AutoML модели"
          checked={includesAutoMlModels}
          onChange={({ target }) => setIncludesAutoMlModels(target.checked)}
        />
      </div>
    </div>
  );
}

