import { useEffect, useState, useMemo, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { headers } from './config';
import { filterByArtefacts, filterByStatuses, lessMonthCheck } from './helpers';
import { mapFields, mapFilterArtefacts } from './mapping';

import makeStyles from './styles';

import Filter from '../../../../shared/Filters';
import { Table } from '../../../../shared/View/Table';

const Assignments = ({ data }) => {
  const { pathname } = useLocation();
  const classes = makeStyles();

  const [artFiltersStatus, setArtFiltersStatus] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState([]);
  const [groups, setGroups] = useState([]);
  const [chosenFilters, setChosenFilters] = useState({});
  const [tableData, setTableData] = useState([]);

  useEffect(() => {
    const newTableData = data.rootAssignments.map(mapFields);
    const newGroups = newTableData.reduce(
      (acc, assignment) => (acc.includes(assignment.ASSIGNMENT_STATUS) ? acc : [...acc, assignment.ASSIGNMENT_STATUS]),
      [],
    );

    setTableData(newTableData);
    setGroups(newGroups);
  }, [data]);

  const path = useMemo(() => pathname.split('/assignment')[0], [pathname]);

  const tableRows = useMemo(
    () =>
      tableData
        .filter(({ ASSIGNMENT_STATUS }) => filterByStatuses(ASSIGNMENT_STATUS, selectedGroups))
        .filter(({ ASSIGNMENTS }) => filterByArtefacts(ASSIGNMENTS, chosenFilters))
        .map(
          ({
            ASSIGNMENT_ACTUAL_END_DATE,
            ASSIGNMENT_INITIAL_END_DATE,
            ASSIGNMENT_DEPARTMENT,
            ASSIGNMENT_MODEL,
            ASSIGNMENT_RISK_TYPE,
            ASSIGNMENT_STATUS,
            ASSIGNMENT_TEXT,
            ASSIGNMENT_UO_NAME,
            EFFECTIVE_FROM,
            ASSIGNMENTS,
            ID,
          }) => ({
            assignment_uo_name: {
              value: ASSIGNMENT_UO_NAME,
            },
            assignment_text: {
              value: ASSIGNMENT_TEXT,
            },
            assignment_department: {
              value: ASSIGNMENT_DEPARTMENT,
            },
            assignment_initial_end_date: {
              value: ASSIGNMENT_INITIAL_END_DATE,
              styles:
                ASSIGNMENT_INITIAL_END_DATE &&
                !ASSIGNMENT_ACTUAL_END_DATE &&
                lessMonthCheck(ASSIGNMENT_INITIAL_END_DATE)
                  ? classes.warning
                  : null,
            },
            assignment_actual_end_date: {
              value: ASSIGNMENT_ACTUAL_END_DATE,
              styles: ASSIGNMENT_ACTUAL_END_DATE && lessMonthCheck(ASSIGNMENT_ACTUAL_END_DATE) ? classes.warning : null,
            },
            assignment_status: {
              value: ASSIGNMENT_STATUS,
              styles: ASSIGNMENT_STATUS.toLowerCase() === 'просрочено' ? classes.alarm : null,
            },
            assignment_model: {
              value: ASSIGNMENT_MODEL,
            },
            assignment_risk_type: {
              value: ASSIGNMENT_RISK_TYPE,
            },
            effective_from: {
              value: EFFECTIVE_FROM.timestampt,
              displayValue: EFFECTIVE_FROM.dateFormatted,
            },
            assignments: {
              value: ASSIGNMENTS,
            },
            root_assignment_id: {
              value: ID,
            },
            first_assignment_id: {
              value: ASSIGNMENTS[0].ID,
            },
          }),
        ),
    [chosenFilters, classes, selectedGroups, tableData],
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

  const handleCloseFilter = useCallback(() => {
    setArtFiltersStatus(false);
  }, []);

  if (!data.rootAssignments.length) return <div>Assignments not found</div>;

  return (
    <div>
      <Filter
        open={artFiltersStatus}
        handleClose={handleCloseFilter}
        data={mapFilterArtefacts(data)}
        chosenFilters={chosenFilters}
        setChosenFilters={setChosenFilters}
      />
      <Table
        name="assignment"
        rows={tableRows}
        headers={headers}
        groups={groups}
        groupsLabel="По статусам:"
        groupsValue={selectedGroups}
        sortCol={8}
        sortDirection="desc"
        rowsPerPageDefault={10}
        enableFilter
        setGroup={handleClickOnGroup}
        filterAction={() => setArtFiltersStatus(true)}
        rowComponent={({ root_assignment_id, first_assignment_id }) => ({
          component: Link,
          to: `${path}/assignment/${root_assignment_id.value}/${first_assignment_id.value}`,
        })}
      />
    </div>
  );
};

export default Assignments;
