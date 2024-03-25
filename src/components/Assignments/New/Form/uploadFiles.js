export default async (files, api, rootAssignmentId) => {
  const results = [];
  for (const file of files) {
    const { tech } = file;
    const body = createBody(file.file, tech, file.artefact_id, rootAssignmentId);
    const res = await api({ path: '/assignmentUpload', body });
    results.push(res);
  }
  return results;
};

const createBody = (file, tech, artefactId, rootAssignmentId) => {
  const data = new FormData();
  data.append('file', file);
  data.append('name', tech);
  data.append('artefactId', artefactId);
  data.append('rootAssignmentId', rootAssignmentId);
  data.append('action', 'addArtefact');
  return data;
};
