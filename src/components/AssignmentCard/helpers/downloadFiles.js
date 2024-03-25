export default async (api, row) => {
  const fileMeta = row.ARTEFACT_VALUE.split('/');
  const fileName = fileMeta.length > 1 ? fileMeta[fileMeta.length - 1].split('?')[0] : row.ARTEFACT_VALUE;
  const path = fileMeta.filter((f) => f.includes('assignment'))[0];
  const fileLink = await api({
    path: `/download?model=${path}&name=${fileName}`,
    json: true,
  })
    .then((response) => {
      if (response.status === 200) return response.blob();
      throw new Error();
    })
    .then((d) => {
      const url = window.URL.createObjectURL(new Blob([d]));
      const a = document.createElement('a');
      a.href = url;
      a.setAttribute('target', '_blank');
      a.setAttribute('download', fileName);
      document.body.appendChild(a);
      a.click();
      a.remove();
    })
    .catch(() => {
      const a = document.createElement('a');
      a.href = row.ARTEFACT_VALUE;
      a.setAttribute('target', '_blank');
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
};
