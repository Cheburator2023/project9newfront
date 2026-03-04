/* eslint-disable no-nested-ternary */
import { useQuery, useLazyQuery } from '@apollo/client';
import { CircularProgress, LinearProgress } from '@material-ui/core';
import React, { useCallback, useState, useContext, useMemo } from 'react';
import { useParams } from 'react-router-dom';

import { ModelModal } from './Action';
import Allocation from './Allocation';
import ModelArtefact from './Artefact';
import Assignments from './Assignments';
import ModelBpmn from './Bpmn';

import {
  INSTANCES_FOR_REMOVE_MODEL,
  USER_GROUPS_FOR_REMOVE_MODEL,
  USER_GROUPS_FOR_EDIT_ARTEFACT,
  USER_GROUPS_FOR_ROLLBACK_MODEL,
  NEW_INSTANCES_FOR_REMOVE_MODEL,
  USER_GROUPS_FOR_STOP_MODEL,
  MODEL_STATUSES_FOR_REMOVE_MODEL,
  MODEL_SUSPEND_STAGE_NAMES,
} from './constants';

import { checkForDateNotSet, getArtefactByName, checkUserForAccessGroups } from './helpers';

import { ModelMain } from './Main';
import MlFLow from './Mlflow';
import { ModelCardContext } from './ModelCardContext';
import { ModelCardHeader } from './ModelCardHeader';

import { GET_MODEL, GET_TASK_ARTEFACTS } from './queries';

import ModelTask from './Task';
import ModelUsers from './Users';

import { UserContext } from '../AppLayout/Layout/UserContext';

const Model = () => {
  const user = useContext(UserContext);
  const params = useParams();
  const { id, version, content, card } = params;

  const [artefacts, setArtefacts] = useState([]);
  const [enableRollback, setEnableRollback] = useState(false);
  const [enableRemove, setEnableRemove] = useState(false);
  const [enableStop, setEnableStop] = useState(false);
  const [lastInstance, setLastInstance] = useState(null);

  const [rollbackTree, setRollbackTree] = useState([]);
  const [isRollbackSubmitted, setIsRollbackSubmitted] = useState(false);
  const [modelAction, setModelAction] = useState(null);

  const toggleRollbackStatus = useCallback(() => {
    setIsRollbackSubmitted(!isRollbackSubmitted);
  }, [isRollbackSubmitted]);

  const [loadTaskArtefacts] = useLazyQuery(GET_TASK_ARTEFACTS);

  const {
    data,
    refetch: refechModel,
    loading: loadingModel,
  } = useQuery(GET_MODEL, {
    variables: {
      id,
      version,
      card: card ? [card] : ['initialization', 'model', 'removal', 'data', 'validation', 'monitoring', 'extend', 'integration'],
    },
    fetchPolicy: 'network-only',
    skip: !id || !version,
    onCompleted: async ({ card: { ARTEFACTS, MODELS_IS_ACTIVE_FLG, TASKS, INSTANCES } }) => {
      if (user) {
        const newArtefacts = await getArtefacts({
          userGroups: user.groups,
          modelArtefacts: ARTEFACTS,
          isActiveModel: MODELS_IS_ACTIVE_FLG,
        });
        setArtefacts(newArtefacts);

        const rollbackActionStatus = getRollbackActionStatus({ tasks: TASKS, userGroups: user.groups });
        setEnableRollback(rollbackActionStatus);

        const removeActionStatus = getRemoveActionStatus({ instances: INSTANCES, userGroups: user.groups });
        setEnableRemove(removeActionStatus);

        const stopActionStatus = getStopActionStatus({ instances: INSTANCES, userGroups: user.groups });
        setEnableStop(stopActionStatus);

        const newLastInstance = getLastInstance({ instances: INSTANCES });
        setLastInstance(newLastInstance);
      }
    },
  });

  const getArtefacts = async ({ userGroups, modelArtefacts, isActiveModel }) => {
    const modelIdArtefact = getArtefactByName(modelArtefacts, 'model_id');
    const productNameArtefact = getArtefactByName(modelArtefacts, 'product_name');
    const modelIsUsedArtefact = getArtefactByName(modelArtefacts, 'model_is_used');
    const implementationDecisionArtefact = getArtefactByName(modelArtefacts, 'implementation_decision');
    const modelEpic12Artefact = getArtefactByName(modelArtefacts, 'model_epic_12');
    const modelEpic12DateArtefact = getArtefactByName(modelArtefacts, 'model_epic_12_date');
    const modelPsiProtocolArtefact = getArtefactByName(modelArtefacts, 'psi_protocol');
    const devTeamArtefact = getArtefactByName(modelArtefacts, 'dev_team');
    const assignmentContractorArtefact = getArtefactByName(modelArtefacts, 'assignment_contractor');

    const isUserHasEditPermission = checkUserForAccessGroups(userGroups, USER_GROUPS_FOR_EDIT_ARTEFACT);

    if (!modelIsUsedArtefact) {
      const taskArtefacts = await loadTaskArtefacts({ variables: { taskId: 'psevdotask' } });
      const inputModelIsUsedArtefact = getArtefactByName(taskArtefacts.data.inputArtefacts, 'model_is_used');

      const newModelIsUsedArtefact = {
        ...inputModelIsUsedArtefact,
        IS_EDIT_FLG: isUserHasEditPermission && isActiveModel ? '1' : '0',
        IS_MAIN_INFO_FLG: 1,
        VALUES: [
          {
            ARTEFACT_ORIGINAL_VALUE: ' ',
          },
        ],
      };

      modelArtefacts = [...modelArtefacts, newModelIsUsedArtefact];
    }

    if (!implementationDecisionArtefact) {
      const taskArtefacts = await loadTaskArtefacts({ variables: { taskId: 'psevdotask' } });
      const inputImplementationDecisionArtefact = getArtefactByName(
        taskArtefacts.data.inputArtefacts,
        'implementation_decision',
      );

      const newImplementationDecisionArtefact = {
        ...inputImplementationDecisionArtefact,
        IS_EDIT_FLG: isUserHasEditPermission && isActiveModel ? '1' : '0',
        IS_MAIN_INFO_FLG: 1,
        VALUES: [
          {
            ARTEFACT_ORIGINAL_VALUE: ' ',
          },
        ],
      };

      modelArtefacts = [...modelArtefacts, newImplementationDecisionArtefact];
    }

    if (!modelEpic12Artefact) {
      const taskArtefacts = await loadTaskArtefacts({ variables: { taskId: 'psevdotask' } });
      const inputModelEpic12Artefact = getArtefactByName(taskArtefacts.data.inputArtefacts, 'model_epic_12');

      const newModelEpic12Artefact = {
        ...inputModelEpic12Artefact,
        IS_EDIT_FLG: isUserHasEditPermission && isActiveModel ? '1' : '0',
        VALUES: [
          {
            ARTEFACT_ORIGINAL_VALUE: ' ',
          },
        ],
      };

      modelArtefacts = [...modelArtefacts, newModelEpic12Artefact];
    }

    if (!modelPsiProtocolArtefact) {
      const taskArtefacts = await loadTaskArtefacts({ variables: { taskId: 'psevdotask' } });
      const inputModelPsiProtocolArtefact = getArtefactByName(taskArtefacts.data.inputArtefacts, 'psi_protocol');

      const newModelPsiProtocolArtefact = {
        ...inputModelPsiProtocolArtefact,
        IS_EDIT_FLG: isUserHasEditPermission && isActiveModel ? '1' : '0',
        VALUES: [
          {
            ARTEFACT_ORIGINAL_VALUE: ' ',
          },
        ],
      };

      modelArtefacts = [...modelArtefacts, newModelPsiProtocolArtefact];
    }

    if (!modelEpic12DateArtefact) {
      const taskArtefacts = await loadTaskArtefacts({ variables: { taskId: 'psevdotask' } });
      const inputModelEpic12DateArtefact = getArtefactByName(taskArtefacts.data.inputArtefacts, 'model_epic_12_date');

      const newModelEpic12DateArtefact = {
        ...inputModelEpic12DateArtefact,
        IS_EDIT_FLG: isUserHasEditPermission && isActiveModel ? '1' : '0',
        VALUES: [
          {
            ARTEFACT_ORIGINAL_VALUE: ' ',
          },
        ],
      };

      modelArtefacts = [...modelArtefacts, newModelEpic12DateArtefact];
    }

    if (productNameArtefact && !modelIdArtefact) {
      const response = await loadTaskArtefacts({ variables: { taskId: 'filling_information' } });

      if (!response?.data?.inputArtefacts) {
        return modelArtefacts;
      }

      const inputModelIdArtefact = getArtefactByName(response.data.inputArtefacts, 'model_id');

      const newModelIdArtefact = {
        ...inputModelIdArtefact,
        IS_EDIT_FLG: isUserHasEditPermission && isActiveModel ? '1' : '0',
        VALUES: [
          {
            ARTEFACT_ORIGINAL_VALUE: ' ',
          },
        ],
      };

      modelArtefacts = [...modelArtefacts, newModelIdArtefact];
    }

    if (!devTeamArtefact) {
      const taskArtefacts = await loadTaskArtefacts({ variables: { taskId: 'psevdotask' } });
      const inputModelDevTeamArtefact = getArtefactByName(taskArtefacts.data.inputArtefacts, 'dev_team');

      const newModelDevTeamArtefact = {
        ...inputModelDevTeamArtefact,
        IS_EDIT_FLG: isUserHasEditPermission && isActiveModel ? '1' : '0',
        VALUES: [
          {
            ARTEFACT_ORIGINAL_VALUE: ' ',
          },
        ],
      };

      modelArtefacts = [...modelArtefacts, newModelDevTeamArtefact];
    }

    if (!assignmentContractorArtefact) {
      const taskArtefacts = await loadTaskArtefacts({ variables: { taskId: 'psevdotask' } });
      const inputAssignmentContractorArtefact = getArtefactByName(taskArtefacts.data.inputArtefacts, 'assignment_contractor');

      const newAssignmentContractorArtefact = {
        ...inputAssignmentContractorArtefact,
        IS_EDIT_FLG: isUserHasEditPermission ? '1' : '0',
        VALUES: [
          {
            ARTEFACT_ORIGINAL_VALUE: ' ',
          },
        ],
      };

      modelArtefacts = [...modelArtefacts, newAssignmentContractorArtefact];
    }

    return modelArtefacts;
  };

  const getRollbackActionStatus = ({ userGroups, tasks }) => {
    const userHasTasks = tasks.length;
    const userFromDsDepartment = checkUserForAccessGroups(userGroups, USER_GROUPS_FOR_ROLLBACK_MODEL);

    return Boolean(userHasTasks || userFromDsDepartment);
  };

  const getRemoveActionStatus = ({ userGroups, instances }) => {
    const userHasAccess = checkUserForAccessGroups(userGroups, USER_GROUPS_FOR_REMOVE_MODEL);

    const modelActiveInstances = instances.reduce((activeInstances, currentInstance) => {
      if (NEW_INSTANCES_FOR_REMOVE_MODEL.includes(currentInstance.BPMN_KEY_DESC)) {
        return [...activeInstances, currentInstance.BPMN_KEY_DESC];
      }

      if (checkForDateNotSet(currentInstance.EFFECTIVE_TO)) {
        return [...activeInstances, currentInstance.BPMN_KEY_DESC];
      }

      return activeInstances;
    }, []);

    const modelHasCorrectActiveInstance = modelActiveInstances.some((activeInstance) =>
      [...INSTANCES_FOR_REMOVE_MODEL, ...NEW_INSTANCES_FOR_REMOVE_MODEL].includes(activeInstance),
    );

    const modelHasCorrectStatus = MODEL_STATUSES_FOR_REMOVE_MODEL.some((status) => data.card.STATUS === status);

    const isRemoveModelAlreadyRunning = MODEL_SUSPEND_STAGE_NAMES.some(
      (stageName) => data.card.BUSINESS_STATUS === stageName,
    );

    return userHasAccess && !isRemoveModelAlreadyRunning && (modelHasCorrectActiveInstance || modelHasCorrectStatus);
  };

  const getStopActionStatus = ({ userGroups, instances }) => {
    const userHasAccess = checkUserForAccessGroups(userGroups, USER_GROUPS_FOR_STOP_MODEL);
    const isStopModelAlreadyRunning = MODEL_SUSPEND_STAGE_NAMES.some(
      (stageName) => data.card.BUSINESS_STATUS === stageName,
    );

    return userHasAccess && !isStopModelAlreadyRunning;
  };

  const getLastInstance = ({ instances }) => {
    const sortedInstances = [...instances].sort((a, b) => Number(a.CREATE_DTTM) - Number(b.CREATE_DTTM));

    return sortedInstances[sortedInstances.length - 1];
  };

  const handleRefetchModel = async () => {
    setTimeout(() => {
      refechModel({
        id,
        version,
        card: card ? [card] : ['initialization', 'model', 'removal'],
      });
    }, 2000);
  };

  const ctx = useMemo(
    () => ({
      rollbackTree,
      isRollbackSubmitted,
      setRollbackTree,
      toggleRollbackStatus,
    }),
    [rollbackTree, isRollbackSubmitted],
  );

  return (
    <div>
      <ModelCardContext.Provider value={ctx}>
        {loadingModel ? (
          <CircularProgress />
        ) : !data?.card ? (
          <div>Модель не найдена</div>
        ) : (
          <>
            <ModelModal
              modelAction={modelAction}
              setModelAction={setModelAction}
              data={data}
              onSuccess={handleRefetchModel}
            />

            {loadingModel && <LinearProgress style={{ marginTop: 8 }} />}

            {content !== 'allocation' && (
              <>
                <ModelCardHeader
                  setModelAction={setModelAction}
                  data={data.card.VERSIONS || []}
                  modelActiveStatus={data.card.MODELS_IS_ACTIVE_FLG}
                  enableRollback={enableRollback}
                  enableRemove={enableRemove}
                  enableStop={enableStop}
                  {...params}
                />
                <ModelTask data={data.card.TASKS || []} modelId={data.card.MODEL_ID} mutate={handleRefetchModel} />
              </>
            )}
            {(content === 'main' || !content) && (
              <ModelMain
                id={data.card.ROOT_MODEL_ID}
                version={data.card.MODEL_VERSION}
                data={data.card}
                artefacts={artefacts}
                mutate={handleRefetchModel}
              />
            )}
            {content === 'users' && (
              <ModelUsers
                data={data.card.USERS}
                model={data.card.MODEL_ID}
                tasks={data.card.TASKS}
                mutate={handleRefetchModel}
              />
            )}
            {content === 'artefact' && (
              <ModelArtefact
                id={data.card.ROOT_MODEL_ID}
                model={data.card.MODEL_ID}
                version={data.card.MODEL_VERSION}
                model_alias={data.card.MODEL_ALIAS}
                data={data.card.ARTEFACTS}
                mutate={handleRefetchModel}
              />
            )}
            {content === 'bpmn' && lastInstance && (
              <ModelBpmn instance={lastInstance} model={data.card.MODEL_ID} mutate={handleRefetchModel} />
            )}
            {content === 'mlflow' && <MlFLow model={data.card.MODEL_ID} />}
            {content === 'assignment' && <Assignments rootAssignments={data.card.ASSIGNMENTS} />}
            {content === 'allocation' && (
              <Allocation model_id={data.card.MODEL_ID} model_alias={data.card.MODEL_ALIAS} users={data.card.USERS} />
            )}
          </>
        )}
      </ModelCardContext.Provider>
    </div>
  );
};

export default Model;
