import { IconButton, Tooltip } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'
import { Edit as EditIcon } from '@material-ui/icons'
import React, { useMemo, useState, useContext } from 'react'
import { Link } from 'react-router-dom'

import { col1, col2 } from './mapping'
import MetaEdit from './MetaEdit'

import SimpleList from '../../../shared/View/SimpleList'

import { SUM_MF_PREFIX } from '../../AppLayout/Layout/constants'
import { UserContext } from '../../AppLayout/Layout/UserContext'

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    width: '100%',
  },
  item: {
    padding: theme.spacing(2, 4),
    width: '50%',
  },
}))

const MetaModel = ({ data, artefacts, model, mutate }) => {
  const [openEditMeta, setEditMeta] = useState(null)
  const user = useContext(UserContext)

  const canWrite = useMemo(() => {
    /**
     * Проверяет уровень доступа к изменению данных у текущего пользователя.
     *
     * @type {string[]}
     * @return Boolean
     */
    const allowedGroups = ['ds_lead', 'mipm', 'ds', 'business_customer']
    const userCanWrite = ({ groups } = {}) =>
      Array.isArray(groups) ? groups.some((item) => allowedGroups.includes(item)) : false

    return userCanWrite(user)
  }, [])
  const isActiveModel = data.MODELS_IS_ACTIVE_FLG
  const classes = useStyles()

  const parentModelLink = useMemo(() => {
    const previousModelLinkArtefact = artefacts.find(
      (artefact) => artefact.ARTEFACT_TECH_LABEL === 'previous_model_link',
    )

    if (previousModelLinkArtefact) {
      return previousModelLinkArtefact.VALUES?.[0].ARTEFACT_STRING_VALUE
    }
  }, [artefacts])

  const { automlData, automlCheck } = useMemo(() => {
    if (data.AUTOML_MODEL_CUSTOMER) {
      return {
        automlData: ['AUTOML_MODEL_CUSTOMER'],
        automlCheck: true,
      }
    }

    return {
      automlData: [],
      automlCheck: false,
    }
  }, [data.AUTOML_MODEL_CUSTOMER])

  const { columnOne, columnTwo } = useMemo(
    () => ({
      columnOne: col1
        .filter((columnName) => {
          if (columnName === 'parent_model_link' && !parentModelLink) {
            return false
          }

          if (automlCheck && columnName === 'department_value') {
            return false
          }

          return true
        })
        .concat(automlData)
        .map((item) => {
          let value = null

          switch (item) {
            case 'risk_scale':
              value = data[item.toUpperCase()].map((v) => (
                <Link
                  key={`scale.${v.ROOT_RISK_SCALE_ID}`}
                  to={`${SUM_MF_PREFIX}/scale/element/${v.ROOT_RISK_SCALE_ID}`}
                  style={{ marginRight: 12 }}
                >
                  {v.RISK_SCALE_NAME}
                </Link>
              ))
              break
            case 'developing_model_reason': {
              const artefact = data.ARTEFACTS.find(
                (artefact) => artefact.ARTEFACT_TECH_LABEL === 'developing_model_reason',
              )

              if (artefact && artefact.VALUES?.[0]) {
                value = artefact.VALUES[0].ARTEFACT_STRING_VALUE
              }
              break
            }
            case 'parent_model_link': {
              value = <a href={parentModelLink}>Родительская модель</a>
              break
            }
            case 'model_name':
            case 'model_desc':
              value = (
                <>
                  {data[item.toUpperCase()]}
                  {canWrite && isActiveModel && (
                    <Tooltip title="Редактировать">
                      <IconButton
                        onClick={() => setEditMeta({ key: item.toUpperCase(), value: data[item.toUpperCase()] })}
                        style={{ padding: `4px`, marginLeft: '5px' }}
                      >
                        <EditIcon style={{ fontSize: 20 }} />
                      </IconButton>
                    </Tooltip>
                  )}
                </>
              )
              break
            default:
              value = data[item.toUpperCase()]
          }

          return {
            label: item,
            value,
          }
        }),
      columnTwo: col2.map((item) => {
        let value = null
        switch (item) {
          case 'model_creator':
            value = data[item.toUpperCase()] ?? ''
            break
          case 'create_date':
            value = data[item.toUpperCase()]?.dateFormatted
            break
          case 'model_repo_is_created':
            value = data[item.toUpperCase()] ? 'Да' : 'Нет'
            break
          default:
            value = data[item.toUpperCase()]
        }

        return {
          label: item,
          value,
        }
      }),
    }),
    [automlCheck, automlData, data, parentModelLink],
  )

  return (
    <div>
      <MetaEdit
        open={openEditMeta}
        handleClose={() => setEditMeta(null)}
        meta={openEditMeta}
        model={model}
        mutate={mutate}
      />
      <div className={classes.root}>
        <div className={classes.item}>
          <SimpleList data={columnOne} name="model" />
        </div>
        <div className={classes.item}>
          <SimpleList data={columnTwo} name="model" />
        </div>
      </div>
    </div>
  )
}

export default MetaModel
