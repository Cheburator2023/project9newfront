const tranformValues = (values) =>
  values.map((item) => ({
    id: item.value,
    value: item.value,
    parent: item.parent,
    label: item.label,
  }));

const treeSort = (data) =>
  data
    .sort((a, b) => a.parent - b.parent)
    .reduce((prev, curr) => {
      const parentIndex = prev.findIndex((item) => item.id === curr.parent);
      if (parentIndex > -1) {
        prev[parentIndex].children = true;
        curr.select = [curr.id, ...prev[parentIndex].select];
        prev.splice(parentIndex + 1, 0, curr);
      } else {
        curr.select = [curr.id];
        prev.push(curr);
      }
      return prev;
    }, []);

export const trasformData = (data) => ({
  title: data.label,
  data: treeSort(tranformValues(data.values)),
});
