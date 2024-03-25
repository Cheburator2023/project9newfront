import { Button, createTheme, MuiThemeProvider } from '@material-ui/core';
import moment from 'moment';
import React, { useEffect, useMemo, useState, useContext } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import useSWR from 'swr';

import { buttons, headers, statusChangerItems } from './config';
import EditForm from './EditForm';
import ExecuteForm from './ExecuteForm';
import AssignmentHistory from './History';
import { getAssignmentMeta, mapFields } from './mapping';
import query from './query';
import RevisionForm from './RevisionForm';
import StatusChanger from './StatusChanger';

import makeStyles from './styles';

import { withFetch } from '../../shared/FetchProvider';
import { Table } from '../../shared/View/Table';

import { UserContext } from '../AppLayout/Layout/UserContext';

const AssignmentCard = ({ api }) => {
  const classes = makeStyles();
  const user = useContext(UserContext);

  const navigate = useNavigate();
  const { pathname } = useLocation();

  const path = pathname.split('/assignment')[0];

  const [action, setAction] = useState(null);
  const [assignment, setAssignment] = useState(null);

  const { root_assignment_id: rootAssignmentId, assignment_id: assignmentId } = useParams();

  const vars = useMemo(
    () => ({
      rootAssignmentId: Number(rootAssignmentId),
      assignmentId: Number(assignmentId),
    }),
    [rootAssignmentId, assignmentId],
  );

  const { data, mutate } = useSWR([query, vars]);

  useEffect(() => {
    if (data?.rootAssignment) {
      setAssignment(data.rootAssignment.ASSIGNMENTS.find((a) => a.ID === Number(assignmentId)));
    }
  }, [data, assignmentId]);

  const tableRows = useMemo(() => {
    if (data?.rootAssignment && assignment) {
      return mapFields(data?.rootAssignment, assignment, api).map(({ artefact_label, artefact_value }) => ({
        artefact_label: {
          value: artefact_label,
        },
        artefact_value: {
          value: artefact_value,
        },
      }));
    }
  }, [api, assignment, data?.rootAssignment]);

  if (!data?.rootAssignment) return <div>Loading...</div>;
  const { rootAssignment } = data;

  if (!rootAssignment || !assignment) return <div>Assignment not found</div>;

  const { activeAssignmentId, archived } = getAssignmentMeta(rootAssignment, assignmentId);

  const btns = [
    ...buttons,
    {
      label: 'Перейти к текущей версии',
      action: () => navigate(`${path}/assignment/${rootAssignmentId}/${activeAssignmentId}`),
      color: '#0A2896',
      archived: true,
    },
  ];

  const status = rootAssignment.STATUS;

  return (
    <div>
      {statusChangerItems.map(({ onAction, newStatus }) => (
        <StatusChanger
          key={onAction}
          open={action === onAction}
          newStatus={newStatus}
          rootId={rootAssignment.ID}
          handleClose={() => setAction(null)}
          handleSuccessStatusChange={() => {
            setAction(null);
            mutate();
          }}
        />
      ))}
      <RevisionForm
        open={action === 'openRevision'}
        assignment={assignment}
        models={rootAssignment.MODELS}
        handleClose={() => setAction(null)}
        handleSuccessRevision={(editId) => {
          setAction(null);
          navigate(`${path}/assignment/${rootAssignmentId}/${editId}`);
        }}
      />
      <AssignmentHistory
        open={action === 'openHistory'}
        data={rootAssignment.ASSIGNMENTS.sort(
          (a, b) => moment(a.EFFECTIVE_FROM, 'DD.MM.YYYY HH:mm') - moment(b.EFFECTIVE_FROM, 'DD.MM.YYYY HH:mm'),
        )}
        handleClose={() => setAction(null)}
      />
      <ExecuteForm
        open={action === `openExecute`}
        assignment={assignment}
        models={rootAssignment.MODELS}
        handleClose={() => setAction(null)}
        handleSuccessSave={() => mutate()}
        handleSuccessExecute={(editId) => {
          setAction(null);
          navigate(`${path}/assignment/${rootAssignmentId}/${editId}`);
        }}
      />
      <EditForm
        open={action === 'openEdit'}
        assignment={assignment}
        models={rootAssignment.MODELS}
        handleClose={() => setAction(null)}
        handleSuccessEdit={(editId) => {
          setAction(null);
          navigate(`${path}/assignment/${rootAssignmentId}/${editId}`);
        }}
      />
      {archived && <div className={classes.mark}>АРХИВНАЯ ВЕРСИЯ</div>}
      <Table name="assignment" headers={headers} rows={tableRows} disableAction disableFooter />
      <div className={classes.btns}>
        {user.groups &&
          btns
            .filter((btn) => (archived ? btn.archived : !btn.archived))
            .filter((btn) => {
              let check = true;
              if (btn.allowUsr) check = btn.allowUsr.some((r) => user.groups.includes(r));
              if (btn.disableUsr) check = check && !btn.disableUsr.some((r) => user.groups.includes(r));

              if (btn.allowStat) check = check && btn.allowStat.some((s) => s.toUpperCase() === status.toUpperCase());
              if (btn.disableStat)
                check = check && !btn.disableStat.some((s) => s.toUpperCase() === status.toUpperCase());

              return check;
            })
            .map((btn) => {
              const theme = createTheme({
                palette: {
                  primary: {
                    main: btn.color || '#0A2896',
                    contrastText: '#fff',
                  },
                },
              });

              return (
                <MuiThemeProvider key={btn.label} theme={theme}>
                  <Button
                    variant="contained"
                    color="primary"
                    style={{ width: '20%' }}
                    onClick={() => (typeof btn.action === 'string' ? setAction(btn.action) : btn.action())}
                  >
                    {btn.label}
                  </Button>
                </MuiThemeProvider>
              );
            })}
      </div>
    </div>
  );
};

export default withFetch(AssignmentCard);
