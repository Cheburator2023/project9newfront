import React from 'react';
import useSWR, { useSWRConfig } from 'swr';

import mutation from './mutation';
import query from './query';
import ArtefactsList from './View/ArtefactsList';

import { withFetch } from '../../shared/FetchProvider';

const Admin = ({ graphql }) => {
  const { data } = useSWR(query);
  const { mutate } = useSWRConfig();

  const refetchData = () => {
    mutate(query);
  };

  if (!data) return <div>Loading...</div>;

  const artefacts = {
    artefacts: data.artefacts.ARTEFACTS,
    types: data.artefacts.TYPES,
  };

  const handleAddArtefact = async (artefact) => {
    delete artefact.VALUES;
    const addArtefactStatus = await graphql({
      query: mutation.addArtefact,
      vars: { newArtefact: artefact },
    });
  };

  const handleEditArtefactValues = async (values) => {
    const editArtefactValuesStatus = await graphql({
      query: mutation.editValues,
      vars: { values },
    });
  };

  return (
    <ArtefactsList
      data={artefacts}
      addArtefact={handleAddArtefact}
      addArtefactValues={handleEditArtefactValues}
      editArtefact={handleAddArtefact}
      editArtefactValues={handleEditArtefactValues}
      refetchData={refetchData}
    />
  );
};

export default withFetch(Admin);
