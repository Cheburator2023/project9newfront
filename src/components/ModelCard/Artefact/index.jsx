import { IconButton, Tooltip } from '@material-ui/core';
import { History, CloudUpload, Link as LinkIcon, Edit as EditIcon } from '@material-ui/icons';
import React, { useMemo, useState, useCallback } from 'react';

import ArtefactEdit from './ArtefactEdit';
import ArtefactHistory from './ArtefactHistory';

import { headers, ACTION_TYPES } from './constants';

import { filterByBusinessGroupLabel, getArtefactValue, getDbArtefactValue, getActionTypes } from './helpers';

import { withFetch } from '../../../shared/FetchProvider';
import { Table } from '../../../shared/View/Table';

const Home = ({ id, version, model_alias, data, disableAction, api, disableGroups, model, mutate }) => {
  const [selectedGroups, setSelectedGroups] = useState([]);
  const [openArtefact, setOpenArtefact] = useState(null);
  const [openEditArtefact, setEditArtefact] = useState(null);

  const groups = useMemo(
    () =>
      data.reduce(
        (prev, d) => {
          if (!prev.includes(d.BUSINESS_GROUP_LABEL)) prev.unshift(d.BUSINESS_GROUP_LABEL);
          return prev;
        },
        ['Файлы'],
      ),
    [data],
  );

  const handleFileUpload = useCallback(
    async (dbArtefactValue, artefactValue) => {
      const fileMeta = dbArtefactValue.split('/');
      const fileName = fileMeta.length > 1 ? fileMeta[fileMeta.length - 1].split('?')[0] : artefactValue;

      await api({
        path: `/download?model=${`model${id}-v${version}`}&name=${fileName}`,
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
          document.body.appendChild(a); // we need to append the element to the dom -> otherwise it will not work in firefox
          a.click();
          a.remove();
        })
        .catch(() => {
          const a = document.createElement('a');
          a.href = artefactValue;
          a.setAttribute('target', '_blank');
          document.body.appendChild(a); // we need to append the element to the dom -> otherwise it will not work in firefox
          a.click();
          a.remove();
        });
    },
    [api, id, version],
  );

  const tableRows = useMemo(
    () =>
      data
        .filter(({ BUSINESS_GROUP_LABEL }) => filterByBusinessGroupLabel(BUSINESS_GROUP_LABEL, selectedGroups))
        .filter(({ ARTEFACT_TYPE_DESC }) => (selectedGroups.includes('Файлы') ? /file/.test(ARTEFACT_TYPE_DESC) : true))
        .map((artefact) => {
          const { VALUES, EFFECTIVE_FROM, ARTEFACT_ID, ARTEFACT_LABEL } = artefact;

          const dbArtefactValue = getDbArtefactValue(VALUES);
          const artefactValue = getArtefactValue(VALUES);

          const actionTypes = getActionTypes(artefact, VALUES);

          return {
            artefact_label: {
              value: ARTEFACT_LABEL,
            },
            artefact_value: {
              value: artefactValue,
            },
            effective_from: {
              value: EFFECTIVE_FROM?.timestampt || '',
              displayValue: EFFECTIVE_FROM?.dateFormatted || '',
            },
            action: {
              value: (
                <div>
                  <Tooltip title="Показать историю изменения артефакта">
                    <IconButton onClick={() => setOpenArtefact(ARTEFACT_ID)} style={{ padding: `4px` }}>
                      <History />
                    </IconButton>
                  </Tooltip>
                  {actionTypes.includes(ACTION_TYPES.FILE) && (
                    <Tooltip title="Скачать файл">
                      <IconButton
                        onClick={() => handleFileUpload(dbArtefactValue, artefactValue)}
                        style={{ padding: `4px` }}
                      >
                        <CloudUpload />
                      </IconButton>
                    </Tooltip>
                  )}
                  {actionTypes.includes(ACTION_TYPES.LINK) && (
                    <Tooltip title="Перейти по ссылке">
                      <IconButton component="a" href={artefactValue} target="_blank" style={{ padding: `4px` }}>
                        <LinkIcon />
                      </IconButton>
                    </Tooltip>
                  )}
                  {actionTypes.includes(ACTION_TYPES.EDIT) && (
                    <Tooltip title="Редактировать артефакт">
                      <IconButton onClick={() => setEditArtefact(artefact)} style={{ padding: `4px` }}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                  )}
                </div>
              ),
            },
          };
        }),
    [data, selectedGroups, handleFileUpload],
  );

  const handleClickOnGroup = useCallback(
    (group) => {
      let newSelectedGroups;

      if (selectedGroups.includes(group)) {
        newSelectedGroups = selectedGroups.filter((selectedGroup) => selectedGroup !== group);
      } else {
        newSelectedGroups = [...selectedGroups, group];
      }

      setSelectedGroups(newSelectedGroups);
    },
    [selectedGroups],
  );

  return (
    <div>
      <ArtefactHistory open={openArtefact} handleClose={() => setOpenArtefact(null)} id={openArtefact} model={model} />
      <ArtefactEdit
        api={api}
        open={openEditArtefact}
        handleClose={() => setEditArtefact(null)}
        artefact={openEditArtefact}
        model={model}
        model_alias={model_alias}
        mutate={mutate}
      />
      <Table
        name="artefact"
        rows={tableRows}
        headers={headers}
        groups={groups}
        groupsValue={selectedGroups}
        groupsLabel="По типам артефактов:"
        sortDirection="desc"
        sortCol={2}
        rowsPerPageDefault={10}
        setGroup={handleClickOnGroup}
        disableAction={disableAction}
        disableGroups={disableGroups}
      />
    </div>
  );
};

export default withFetch(Home);
