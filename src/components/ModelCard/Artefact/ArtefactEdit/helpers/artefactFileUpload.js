const prepareFormData = (model, file, name, key) => {
  const data = new FormData()
  data.append('file', file)
  data.append('model', model)
  data.append('name', name)
  data.append('key', key)
  return data
}

const isFileField = (f) => f?.type === 'file_object_storage' || f?.value?.type === 'file'

const getPayload = (f) => (isFileField(f) ? f?.value?.content : undefined)

const isFileLike = (x) =>
  x && typeof x === 'object' && typeof x.name === 'string' && typeof x.arrayBuffer === 'function'

export {
  prepareFormData,
  isFileField,
  getPayload,
  isFileLike,
}
