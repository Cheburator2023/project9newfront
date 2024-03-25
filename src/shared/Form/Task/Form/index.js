import { Button, IconButton, LinearProgress, Tooltip } from '@material-ui/core';
import { Close, ClearAll, Save } from '@material-ui/icons';
import { Formik, Form } from 'formik';
import React from 'react';
import * as Yup from 'yup';

import useStyles from './styles';

import InputField from '../../Input';

const TaskForm = ({
  initialValues,
  validationSchema,
  fields,
  handleSubmit = () => {},
  handleSave = () => {},
  handleClose = () => {},
  handleRecalculate = () => ({}),
  disabled,
}) => {
  const classes = useStyles();
  return (
    <div>
      <Formik
        initialValues={initialValues}
        validationSchema={Yup.object(validationSchema)}
        validate={(v) => {
          const patternFields = fields.filter((f) => f.pattern);
          const errors = patternFields.reduce((prev, f) => {
            const { id, type, pattern } = f;
            const reg = new RegExp(pattern);
            const val = v[id];
            if (['link', 'text', 'estimation'].includes(type) && !reg.test(val)) prev[id] = 'Неверный формат';

            if (type === 'file_link' && ['link'].includes(val.type) && !reg.test(val.content.name))
              prev[id] = 'Неверный формат';
            return prev;
          }, {});
          return errors;
        }}
        onSubmit={(v, a) => handleSubmit(v, a, fields)}
      >
        {({ values, setFieldValue, submitForm, touched, errors, resetForm, setStatus, status, handleBlur }) => {
          const recalcValues = handleRecalculate(values);

          const saveBtnClick = () => {
            handleSave(values, { setStatus }, fields);
          };
          return (
            <div className={classes.root}>
              {['upload', 'save'].includes(status) && (
                <div className={classes.action}>
                  <div className={classes.progress}>
                    {status === 'upload' && <div>Загрузка файлов</div>}
                    {status === 'save' && <div>Запись в БД</div>}
                    <LinearProgress />
                  </div>
                </div>
              )}
              {!['upload', 'save'].includes(status) && (
                <div className={classes.action}>
                  <div className={classes.grow} />
                  {!disabled && (
                    <Tooltip title="Сохранить заполненные поля">
                      <IconButton onClick={saveBtnClick} disabled={['upload'].includes(status)}>
                        <Save />
                      </IconButton>
                    </Tooltip>
                  )}
                  {!disabled && (
                    <Tooltip title="Очистить форму">
                      <IconButton onClick={resetForm} disabled={['upload'].includes(status)}>
                        <ClearAll />
                      </IconButton>
                    </Tooltip>
                  )}
                  <Tooltip title="Закрыть окно">
                    <IconButton onClick={handleClose} disabled={['upload'].includes(status)}>
                      <Close />
                    </IconButton>
                  </Tooltip>
                </div>
              )}
              <Form className={classes.form}>
                {fields.map((inputProps, index) => {
                  // CUrrent value
                  inputProps.value = values[inputProps.id];
                  // Recalculated value
                  if (inputProps.type === 'estimation') inputProps.estimate = recalcValues[inputProps.tech];
                  // OnBlur
                  inputProps.onBlur = handleBlur;
                  // Onchange value
                  inputProps.onChange = (e) => setFieldValue(inputProps.id, e.target.value);
                  // Error
                  inputProps.touched = touched[inputProps.id];
                  inputProps.errors = errors[inputProps.id];
                  // console.log(inputProps)
                  return <InputField key={`task.form.artefact.${index}`} inputProps={inputProps} />;
                })}
                {['upload', 'save'].includes(status) && (
                  <div>
                    {status === 'upload' && <div>Загрузка файлов</div>}
                    {status === 'save' && <div>Запись в БД</div>}
                    <LinearProgress />
                  </div>
                )}
                {!status && !disabled && (
                  <Button className={classes.btn} variant="contained" color="primary" onClick={submitForm}>
                    Завершить
                  </Button>
                )}
                {(status === 'complete' || disabled) && (
                  <Button className={classes.btn} variant="contained" color="secondary" onClick={handleClose}>
                    Закрыть
                  </Button>
                )}
              </Form>
            </div>
          );
        }}
      </Formik>
    </div>
  );
};

export default TaskForm;
