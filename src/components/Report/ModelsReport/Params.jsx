import React, { useState, useEffect } from 'react';

import useStyles from './styles';

import { Checkbox } from '../../../shared/Form/Input/Checkbox';
import { InputSearchSelect } from '../../../shared/Form/Input/InputSearchSelect';

import { useArtefact } from '../useArtefact';
import { useKeycloakUsers } from '../useKeycloakUsers';
import { useModels } from '../useModels';

const getArtefactValueId = (option) => option.id;

export function Params({ onChange }) {
  const classes = useStyles();

  // Business customers
  const { usersList: businessCustomersUsersList, loading: loadingUsers } = useKeycloakUsers(['business_customer']);
  const [selectedBCUserOptions, setSelectedBCUserOptions] = useState([]);

  // DS Departments
  const { artefactOptionsList: departmentsList, loading: loadingDepartments } = useArtefact(7);
  const [selectedDSDepartmentsOptions, setSelectedDSDepartmentsOptions] = useState([]);

  // Models
  const { modelsList, loading: loadingModels } = useModels();
  const [selectedModelOption, setSelectedModelOption] = useState(null);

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

  // AutoML models
  const [includesArchiveModels, setIncludesArchiveModels] = useState(false);

  useEffect(() => {
    onChange({
      model_tmpl: selectedModelOption?.label,
      cust_tmpl: selectedBCUserOptions.map(getArtefactValueId),
      model_priority_template: selectedSignificanceValidityOptions.map(getArtefactValueId),
      model_type_id_filter: selectedModelTypesOptions.map(getArtefactValueId),
      company_group_id_filter: selectedGroupCompaniesOptions.map(getArtefactValueId),
      product_and_scope_id_filter: selectedProductsOptions.map(getArtefactValueId),
      model_developing_reasons: selectedDevelopingModelReasonsOptions.map(getArtefactValueId),
      model_ds_departments: selectedDSDepartmentsOptions.map(getArtefactValueId),
      includes_automl_models: includesAutoMlModels ? '1' : '0',
      includes_archive_models: includesArchiveModels ? '1' : '0',
    });
  }, [
    includesAutoMlModels,
    includesArchiveModels,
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
      <div className={classes.input}>
        <Checkbox
          label="Добавить в отчёт Архивные модели"
          checked={includesArchiveModels}
          onChange={({ target }) => setIncludesArchiveModels(target.checked)}
        />
      </div>
    </div>
  );
}

