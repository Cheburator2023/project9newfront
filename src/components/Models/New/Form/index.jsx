import React, { useState, useEffect, useContext, useMemo } from 'react'
import { Formik, Form, FastField } from 'formik'
import * as Yup from 'yup'
import { Button, Typography, LinearProgress } from '@material-ui/core'
import { Link } from 'react-router-dom'

import InputField from '../../../../shared/Form/Input'
import { withFetch } from '../../../../shared/FetchProvider'

import query from './query'
import { SUM_MF_PREFIX } from '../../../AppLayout/Layout/constants'
import { UserContext } from '../../../AppLayout/Layout/UserContext'

import { schema, SELECT_TYPES } from './schema'
import { getInputArtefact } from './inputArtefact'

// --- Helper Functions ---

const buildFormFields = (data, user) => {
  return schema.map((field) => {
    if (field.id === 'PARENT_MODEL_ID') {
      return {
        ...field,
        resolveOptions: (artefactValueId) => field.resolveOptions({ artefactValueId, models: data.cards }),
        values: field.resolveOptions({ artefactValueId: null, models: data.cards }),
      }
    }

    if (SELECT_TYPES.includes(field.type)) {
      const artefactValues = data?.classificators.find((artefact) => artefact.ARTEFACT_ID === field.key)?.VALUES

      if (artefactValues) {
        return {
          ...field,
          values: artefactValues.map((artefactValue) => ({
            label: artefactValue.ARTEFACT_VALUE,
            value: artefactValue.ARTEFACT_VALUE_ID,
            parent: artefactValue.ARTEFACT_PARENT_VALUE_ID,
          })),
        }
      }
    }

    return field
  })
}
const getValidationRule = (item) => {
  const { type, require } = item

  if (!require) {
    return Yup.mixed()
  }

  if (type === 'text' || type === 'input-search-dropdown') {
    return Yup.string().required('Обязательный')
  }

  if (SELECT_TYPES.includes(type)) {
    return Yup.array().required('Обязательный').min(1)
  }

  return Yup.mixed().required('Обязательный')
}

const prepareVariables = (values, user, data) => {
  const artefacts = getInputArtefact(data.classificators, values)
  const vars = { ...values, ARTEFACTS: artefacts }

  if (user.groups.includes('mipm')) {
    vars.MIPM = user.preferred_username
  }

  vars.business_customer = Array.isArray(vars.business_customer) ? '' : vars.business_customer
  return vars
}

// --- Status Components ---
const LoadingStatus = () => (
  <div>
    <Typography>Создание модели</Typography>
    <LinearProgress />
  </div>
)

const SuccessButtons = ({ newModel, resetForm }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <Link
        to={`${SUM_MF_PREFIX}/model/${newModel.ROOT_MODEL_ID}/${newModel.MODEL_VERSION}/main`}
        style={{ width: '30%' }}
      >
        <Button variant="contained" color="primary" onClick={resetForm} style={{ width: '100%' }}>
          Перейти к модели
        </Button>
      </Link>
      <Button variant="contained" color="primary" style={{ width: '30%' }} onClick={resetForm}>
        Создать новую модель
      </Button>
    </div>
  )
}

const DefaultButtons = ({ submitForm, resetForm }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
    <Button variant="contained" color="primary" style={{ width: '30%' }} onClick={submitForm}>
      Создать модель
    </Button>
    <Button variant="contained" color="secondary" style={{ width: '30%' }} onClick={resetForm}>
      Очистить
    </Button>
  </div>
)

const StatusButtons = ({ status, newModel, submitForm, resetForm }) => {
  if (status === 'loading') {
    return <LoadingStatus />
  }

  if (status === 'complete' && newModel) {
    return <SuccessButtons newModel={newModel} resetForm={resetForm} />
  }

  return (
    <>
      {status === 'error' && <Typography gutterBottom>Ошибка создания модели</Typography>}
      <DefaultButtons submitForm={submitForm} resetForm={resetForm} />
    </>
  )
}

// --- Main Component ---

const NewModelForm = ({ data, graphql }) => {
  const user = useContext(UserContext)

  const [newModel, setNewModel] = useState(null)
  const formFieldsInitial = useMemo(() => buildFormFields(data, user), [data, user])
  const [formFields, setFormFields] = useState(formFieldsInitial)

  useEffect(() => {
    setFormFields(buildFormFields(data, user))
  }, [data, user])

  // Memoized form setup
  const { initialValues, validationSchema } = useMemo(() => {
    return formFields.reduce(
      (prev, item) => {
        prev.initialValues[item.id] = ['text', 'user'].includes(item.type) ? '' : []
        if (item.id === 'PARENT_MODEL_ID') prev.initialValues[item.id] = ''

        prev.validationSchema[item.id] = getValidationRule(item)

        return prev
      },
      {
        initialValues: {},
        validationSchema: {},
      },
    )
  }, [formFields])

  const validationSchemaYup = useMemo(() => Yup.object(validationSchema), [validationSchema])

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchemaYup}
      onSubmit={async (values, actions) => {
        const vars = prepareVariables(values, user, data)
        actions.setStatus('loading')

        try {
          const result = await graphql({ query, vars })
          if (result?.newCard?.ROOT_MODEL_ID) {
            actions.setStatus('complete')
            setNewModel(result.newCard)
          }
        } catch (e) {
          console.error(e)
          actions.setStatus('error')
        }
      }}
    >
      {({ values, touched, errors, setFieldValue, submitForm, resetForm, status }) => {
        const handleDependentChange = (fieldId, newValue) => {
          const dependedFields = formFields.filter((formField) => formField.dependsOn === fieldId)

          if (!dependedFields.length) {
            return
          }

          const updatedFields = formFields.map((field) => {
            if (field.dependsOn === fieldId) {
              return {
                ...field,
                require: field.resolveRequireStatus
                  ? field.resolveRequireStatus(newValue?.[0])
                  : Boolean(field.require),
                values: field.resolveOptions ? field.resolveOptions(newValue?.[0]) : field.values,
              }
            }
            return field
          })

          setFormFields(updatedFields)
        }

        return (
          <Form>
            {/* Render unique fields */}
            {formFields
              .filter((f, i, arr) => arr.findIndex((a) => a.id === f.id) === i)
              .map((inputProps) => {
                const value = values[inputProps.id]

                const handleChange = (e) => {
                  const newValue = e.target.value
                  // First, update the Formik field value
                  setFieldValue(inputProps.id, newValue)

                  // Then, trigger any dependent changes
                  handleDependentChange(inputProps.id, newValue)
                }

                const fieldProps = {
                  ...inputProps,
                  value,
                  onChange: handleChange,
                  touched: touched[inputProps.id],
                  errors: errors[inputProps.id],
                }

                const keyForRerender = `${inputProps.id}${!!fieldProps?.require}`

                return (
                  <FastField name={inputProps.id} key={keyForRerender}>
                    {() => <InputField inputProps={fieldProps} />}
                  </FastField>
                )
              })}

            <StatusButtons status={status} resetForm={resetForm} newModel={newModel} submitForm={submitForm} />
          </Form>
        )
      }}
    </Formik>
  )
}

export default withFetch(NewModelForm)
