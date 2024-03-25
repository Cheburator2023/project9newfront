export default (model, id, file, tech, key) => {
  const data = new FormData();
  data.append('file', file);
  data.append('model', model);
  data.append('name', tech);
  data.append('task', id);
  data.append('key', key);
  return data;
};
