import { useQuery, useMutation } from '@apollo/client'
import React, { useState } from 'react'

import { fieldMapping, artefactMapping } from './helpers/formMapping'
import {
  prepareFormData,
  isFileField,
  getPayload,
  isFileLike,
  ts
} from './helpers/artefactFileUpload'

import { UPDATE_ARTEFACTS_HISTORY } from './mutations'
import { GET_POSSIBLE_VALUES } from './queries'

import ModalForm from '../../../../shared/Form/ModalForm'

const ArtefactEdit = ({ api, open, handleClose, artefact, model, model_alias, mutate }) => {
  const [uploading, setUploading] = useState(false)
  const [updateArtefactsHistory] = useMutation(UPDATE_ARTEFACTS_HISTORY)
  const { data } = useQuery(GET_POSSIBLE_VALUES, { variables: { id: artefact?.ARTEFACT_ID } })

  const uploadFiles = async (fr) => {
    const results = []
    for (const file of fr) {
      const res = await api({ path: '/upload', body: file })
      results.push(res)
    }
    return results
  }

  const resolveFileValues = async (fields, artefact, model) => {
    const fileField = fields.find(isFileField)
    if (!fileField) return null

    const payload = getPayload(fileField)
    if (!payload) return null

    const file = Array.isArray(payload) ? payload.find(isFileLike) : payload
    if (!isFileLike(file)) return null

    const backendName = `${ String(artefact?.ARTEFACT_TECH_LABEL ?? 'file') }_${ ts() }`

    const form = prepareFormData(model, file, backendName, fileField.id)
    const [uploaded] = await uploadFiles([form])

    return {
      url: uploaded?.path || uploaded?.key || '',
      original: file.name
    }
  }

  const handleSubmit = async (_, action, fields) => {
    try {
      setUploading(true)
      action.setStatus('loading')

      const filePayload = await resolveFileValues(fields, artefact, model_alias)

      const artefactVars = artefactMapping(artefact, fields)
      if (filePayload?.url) artefactVars.ARTEFACT_STRING_VALUE = filePayload.url
      if (filePayload?.original) artefactVars.ARTEFACT_ORIGINAL_VALUE = filePayload.original

      await updateArtefactsHistory({
        variables: {
          model,
          artefact: artefactVars
        },
        onCompleted: () => {
          action.setStatus('complete')
          mutate()
        },
        onError: () => {
          action.setStatus('error')
        }
      })
    } catch (e) {
      action.setStatus('error')
    } finally {
      setUploading(false)
    }
  }

  if (!open || !artefact || !data) {
    return null
  }

  const toProps = {
    ...fieldMapping(artefact, data.possibleValues),
    handleSubmit,
    handleClose,
    open,
    headMessage: 'Редактирование выбранного артефакта',
    disable: uploading
  }

  return <ModalForm { ...toProps } />
}

export default ArtefactEdit
