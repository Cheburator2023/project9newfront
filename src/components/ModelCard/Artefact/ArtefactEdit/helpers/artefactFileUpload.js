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

const ts = () => {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${ d.getFullYear() }${ p(d.getMonth() + 1) }${ p(d.getDate()) }_${ p(d.getHours()) }${ p(d.getMinutes()) }${ p(d.getSeconds()) }`
}

export {
  prepareFormData,
  isFileField,
  getPayload,
  isFileLike,
  ts
}
