/* eslint-disable no-nested-ternary */
import { useMutation, useQuery } from '@apollo/client'
import {
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Box,
  CircularProgress
} from '@material-ui/core'

import AttachFileIcon from '@material-ui/icons/AttachFile'
import BackupIcon from '@material-ui/icons/Backup'

import React, { useCallback, useEffect, useState } from 'react'

import ConfirmSelect from './components/ConfirmSelect'
import DateInput from './components/DateInput'
import HistoryButton from './components/HistoryButton'
import HistoryModal from './components/HistoryModal'
import SaveButton from './components/SaveButton'
import YearSelect from './components/YearSelect'

import { UPDATE_USAGE_CONFIRMATION } from './mutations'
import { GET_USAGE_CONFIRMATION } from './queries'
import { styles as useStyles } from './styles'
import { prepareData, canEdit, prepareFormData, getNow } from './utils'

import { withFetch } from '../../../../shared/FetchProvider'

const UsageConfirmation = ({ model_id, model_alias, api, editable }) => {
  const [initialState, setInitialState] = useState()
  const [state, setState] = useState()
  const [files, setFiles] = useState([])
  const [selectedYear, setSelectedYear] = useState(getNow().getFullYear())
  const [historyData, setHistoryData] = useState(null)
  const [isUpdated, setIsUpdated] = useState(false)
  const [isReadyToSave, setIsReadyToSave] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  const classes = useStyles()

  const { data, refetch, loading } = useQuery(GET_USAGE_CONFIRMATION, {
    variables: {
      model_id
    }
  })

  const [updateModelUsageConfirmation] = useMutation(UPDATE_USAGE_CONFIRMATION, {
    onCompleted: () => refetch()
  })

  useEffect(() => {
    if (data && data.getModelUsageConfirmation) {
      const preparedData = prepareData(data.getModelUsageConfirmation)
      setInitialState(preparedData)
      setState(preparedData)
    }
  }, [data, loading])

  useEffect(() => {
    if (!initialState) return

    const hasChanges = JSON.stringify(initialState) !== JSON.stringify(state)

    setIsUpdated(hasChanges)
    if (hasChanges) {
      setIsSaved(false)

      const readyToSave = (() => {
        let hasActiveQuarter = false
        let hasErrors = false

        Object.keys(state).forEach((year) => {
          Object.keys(state[year]).forEach((quarter) => {
            const item = state[year][quarter]
            console.log('🐸 Pepe said >> Object.keys >> item:', item)

            const hasAnyValue = item.CONFIRMATION_DATE || item.CONFIRMED || item.ARTIFACT_LINK

            const hasDateDisabled = !editable || !canEdit(quarter, year) || Boolean(item?.CONFIRMATION_DATE)
            console.log('🐸 Pepe said >> Object.keys >> hasDateDisabled:', hasDateDisabled)

            if (hasAnyValue) {
              hasActiveQuarter = true

              if (!item.CONFIRMATION_DATE) {
                hasErrors = true
              }

              if (item.CONFIRMED && !item.ARTIFACT_LINK) {
                hasErrors = true
              }

              if (item.ARTIFACT_LINK && hasDateDisabled) {
                hasErrors = false
              }
            }
          })
        })

        return hasActiveQuarter && !hasErrors
      })()

      setIsReadyToSave(readyToSave)
    } else {
      setIsReadyToSave(false)
    }
  }, [state, initialState])

  const updateState = (year, quarter, key, value) => {
    setState((prevState) => ({
      ...prevState,
      [year]: {
        ...prevState[year],
        [quarter]: {
          ...prevState[year][quarter],
          [key]: value
        }
      }
    }))
  }

  const handleSetFile = (file) => {
    setFiles((prevState) => {
      const fileIndex = prevState.findIndex((f) => f.id === file.id)

      if (fileIndex !== -1) {
        return prevState.map((f, index) => (index === fileIndex ? { ...f, payload: file.payload } : f))
      }
      return [...prevState, file]
    })
  }

  const resetForm = () => {
    setState(initialState)
    setFiles([])
  }

  const uploadFiles = async (fr) => {
    const results = []
    for (const file of fr) {
      const res = await api({ path: '/upload', body: file })
      results.push(res)
    }
    return results
  }

  const saveForm = async () => {
    let updatedData = []
    Object.keys(state).forEach((year) => {
      Object.keys(state[year]).forEach((quarter) => {
        const data = {
          QUARTER: quarter,
          CONFIRMATION_YEAR: Number(year)
        }
        if (state[year][quarter].ARTIFACT_LINK !== initialState[year][quarter].ARTIFACT_LINK) {
          data.ARTIFACT_LINK = state[year][quarter].ARTIFACT_LINK
        }
        if (state[year][quarter].CONFIRMATION_DATE !== initialState[year][quarter].CONFIRMATION_DATE) {
          data.CONFIRMATION_DATE = state[year][quarter].CONFIRMATION_DATE
        }
        if (state[year][quarter].CONFIRMED !== initialState[year][quarter].CONFIRMED) {
          data.CONFIRMED = state[year][quarter].CONFIRMED
        }

        if (Object.keys(data).length > 2) {
          updatedData.push(data)
        }
      })
    })

    if (updatedData.length) {
      setIsLoading(true)

      const updatedFiles = updatedData
        .filter((data) => data.ARTIFACT_LINK)
        .map((data) => {
          const fileId = `${ data.CONFIRMATION_YEAR }.${ data.QUARTER }`
          const fileName = `${ data.CONFIRMATION_YEAR }.${ data.QUARTER }Q.${ data.ARTIFACT_LINK.replace(/\s/g, '_').replace(
            /\.[^/.]+$/,
            ''
          ) }`
          return prepareFormData(model_alias, files.find(({ id }) => id === fileId).payload, fileName, fileId)
        })

      updatedData = updatedData.map((data) => ({
        ...data,
        QUARTER: Number(data.QUARTER)
      }))

      if (updatedFiles.length) {
        const uploadStatus = await uploadFiles(updatedFiles)
        updatedData = updatedData.map((data) => {
          const file = uploadStatus.find((item) => item.key === `${ data.CONFIRMATION_YEAR }.${ data.QUARTER }`)
          return file ? { ...data, ARTIFACT_LINK: file.path } : data
        })
      }

      await updateModelUsageConfirmation({
        variables: {
          model_id,
          data: updatedData
        }
      })

      setIsSaved(true)
      setIsLoading(false)
    }
  }

  const handleFileDownload = useCallback(
    async (link) => {
      const fileMeta = link.split('/')
      const fileName = fileMeta[fileMeta.length - 1].split('?')[0]

      await api({
        path: `/download?model=${ `${ model_alias }` }&name=${ fileName }`,
        json: true
      })
        .then((response) => {
          if (response.status === 200) return response.blob()
          throw new Error()
        })
        .then((d) => {
          const url = window.URL.createObjectURL(new Blob([d]))
          const a = document.createElement('a')
          a.href = url
          a.setAttribute('target', '_blank')
          a.setAttribute('download', fileName)
          document.body.appendChild(a) // we need to append the element to the dom -> otherwise it will not work in firefox
          a.click()
          a.remove()
        })
        .catch(() => {
          const a = document.createElement('a')
          a.href = link
          a.setAttribute('target', '_blank')
          document.body.appendChild(a) // we need to append the element to the dom -> otherwise it will not work in firefox
          a.click()
          a.remove()
        })
    },
    [api, model_alias]
  )

  if (!state) {
    return (
      <div>
        <CircularProgress/>
      </div>
    )
  }

  return (
    <>
      <HistoryModal open={ historyData } handleClose={ () => setHistoryData(null) }/>
      <div style={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '13px 0' } }>
        <div>
          <Box
            fontFamily="Roboto"
            fontSize="14px"
            fontWeight="500"
            lineHeight="17px"
            component="div"
            style={ { marginBottom: '4px' } }
          >
            Подтвердить использование модели
          </Box>
          <Box fontFamily="Roboto" fontSize="12px" lineHeight="15px" component="div" color="text.secondary">
            Выбор даты подтверждения модели
          </Box>
        </div>
        <div>
          <YearSelect years={ Object.keys(state) } onChange={ setSelectedYear }/>
        </div>
      </div>
      <TableContainer component="div">
        <Table component="div">
          <TableHead component="div">
            <TableRow component="div" className={ classes.header }>
              <TableCell component="div" style={ { width: '6%' } }>
                Квартал
              </TableCell>
              <TableCell component="div" style={ { width: '16%' } }>
                Дата
              </TableCell>
              <TableCell component="div" style={ { width: '8%' } }>
                Подтверждение
              </TableCell>
              <TableCell component="div" style={ { width: '4%', paddingLeft: 0 } }>
                <div/>
              </TableCell>
              <TableCell component="div" style={ { width: '60%' } }>
                Артефакт
              </TableCell>
              <TableCell component="div" style={ { width: '6%' } }>
                <div/>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody component="div">
            { Object.keys(state[selectedYear]).map((index) => {
              const itemQuarter = Number(index)
              const current = state[selectedYear][itemQuarter]
              const disabledAttach = !editable || !canEdit(itemQuarter, selectedYear) || !current.CONFIRMED
              const disabledDate =
                !editable ||
                !canEdit(itemQuarter, selectedYear) ||
                Boolean(initialState[selectedYear][itemQuarter].CONFIRMATION_DATE)
              const disabledHistory = !initialState[selectedYear][itemQuarter].CONFIRMATION_DATE
              const disabledDownload = !initialState[selectedYear][itemQuarter].ARTIFACT_LINK

              const needsActiveArtifact = !disabledDate && current.CONFIRMED && !current.ARTIFACT_LINK

              return (
                <TableRow component="div" key={ `table.row.${ itemQuarter }` }>
                  <TableCell component="div">
                    <TextField
                      inputProps={ { style: { textAlign: 'center' } } }
                      variant="outlined"
                      value={ `${ itemQuarter }Q` }
                      classes={ {
                        root: classes.inputRoot
                      } }
                      disabled
                      fullWidth
                    />
                  </TableCell>
                  <TableCell component="div">
                    <DateInput
                      year={ selectedYear }
                      quarter={ itemQuarter }
                      disabled={ disabledDate }
                      confirmation_date={ current.CONFIRMATION_DATE }
                      onChange={ (value) => {
                        updateState(selectedYear, itemQuarter, 'CONFIRMATION_DATE', value)
                        updateState(selectedYear, itemQuarter, 'CONFIRMED', true)
                      } }
                    />
                  </TableCell>
                  <TableCell component="div">
                    <ConfirmSelect
                      disabled={ disabledDate }
                      value={ current.CONFIRMED }
                      onChange={ (value) => updateState(selectedYear, itemQuarter, 'CONFIRMED', value) }
                    />
                  </TableCell>
                  <TableCell component="div" style={ { paddingLeft: '0' } }>
                    <HistoryButton
                      disabled={ disabledHistory }
                      handleClick={ () =>
                        setHistoryData({
                          model_id,
                          quarter: itemQuarter,
                          effective_year: selectedYear,
                          show_confirm: true
                        })
                      }
                    />
                  </TableCell>
                  <TableCell
                    component="div"
                    classes={ {
                      root: classes.cellRoot
                    } }
                  >
                    <TextField
                      disabled={ disabledAttach }
                      value={ current.ARTIFACT_LINK || '' }
                      variant="outlined"
                      classes={ {
                        root: classes.inputRoot
                      } }
                      fullWidth
                      inputProps={ {
                        readOnly: true
                      } }
                    />
                  </TableCell>
                  <TableCell
                    component="div"
                    classes={ {
                      root: classes.cellRoot
                    } }
                    style={ { paddingLeft: '0' } }
                  >
                    <input
                      disabled={ disabledAttach }
                      id={ `upload.file.btn.${ selectedYear }.${ itemQuarter }` }
                      type="file"
                      style={ { display: 'none' } }
                      onChange={ (e) => {
                        if (!e.target.files.length) return

                        const file = {
                          payload: e.target.files[0],
                          id: `${ selectedYear }.${ itemQuarter }`
                        }
                        updateState(selectedYear, itemQuarter, 'ARTIFACT_LINK', file.payload.name)
                        handleSetFile(file)
                      } }
                    />
                    <div className={ classes.buttonGroup }>
                      <Tooltip
                        title={
                          needsActiveArtifact
                            ? 'Прикрепите артефакт для подтверждения!'
                            : disabledAttach
                              ? 'Невозможно прикрепить артефакт'
                              : 'Прикрепить артефакт'
                        }
                      >
                        <label htmlFor={ `upload.file.btn.${ selectedYear }.${ itemQuarter }` }>
                          <IconButton
                            disabled={ disabledAttach }
                            component="span"
                            style={ {
                              padding: `4px`
                            } }
                          >
                            <AttachFileIcon color={ needsActiveArtifact ? 'error' : 'inherit' }/>
                          </IconButton>
                        </label>
                      </Tooltip>
                      <HistoryButton
                        disabled={ disabledHistory }
                        handleClick={ () =>
                          setHistoryData({ model_id, quarter: itemQuarter, effective_year: selectedYear })
                        }
                      />
                      <Tooltip title={ disabledDownload ? 'Артефакт отсутствует' : 'Скачать артефакт' }>
                        <IconButton
                          disabled={ disabledDownload }
                          component="span"
                          style={ { padding: `4px` } }
                          onClick={ () => {
                            handleFileDownload(initialState[selectedYear][itemQuarter].ARTIFACT_LINK)
                          } }
                        >
                          <BackupIcon/>
                        </IconButton>
                      </Tooltip>
                    </div>
                  </TableCell>
                </TableRow>
              )
            }) }
          </TableBody>
        </Table>
      </TableContainer>
      <div style={ { display: 'flex', justifyContent: 'flex-end', margin: '20px 0' } }>
        <Button
          variant="outlined"
          color="primary"
          style={ { minWidth: '200px' } }
          disabled={ !isUpdated || isLoading }
          onClick={ resetForm }
        >
          Отмена
        </Button>
        <SaveButton
          state={ (isSaved && 'saved') || (isLoading && 'loading') || '' }
          disabled={ !isReadyToSave || isLoading }
          onClick={ saveForm }
        />
      </div>
    </>
  )
}

export default withFetch(UsageConfirmation)
