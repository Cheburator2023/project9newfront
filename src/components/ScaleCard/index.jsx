import { useQuery, useMutation } from '@apollo/client';
import { Grid, Card, Button } from '@material-ui/core';
import moment from 'moment';
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

import artefactsMapping from './helpers/artefactsMapping';
import {
  EDIT_RISK_SCALE_ARTEFACT,
  EDIT_RISK_SCALE,
  EDIT_RANK,
  ADD_MODELS,
  DELETE_MODELS,
  DELETE_RANK,
  ADD_RANK,
  ADD_RISK_SCALE_ARTEFACT,
} from './mutations';
import { GET_RISK_SCALE } from './queries';
import useStyles from './styles';
import AcceptActionModal from './View/AcceptActionModal';
import { ContentBlock } from './View/ContentBlock';
import { EditAttr } from './View/EditAttr';
import { EditModel } from './View/EditModel';
import { EditText } from './View/EditText';
import { RangTable } from './View/RangTable';

const Scale = () => {
  const [openModal, setOpenModal] = useState(false);
  const { id } = useParams();
  const classes = useStyles();

  const { data, refetch } = useQuery(GET_RISK_SCALE, { variables: { id: +id } });

  const [addRiskScaleArtefact] = useMutation(ADD_RISK_SCALE_ARTEFACT, {
    onCompleted: () => {
      refetch();
    },
  });
  const [editRiskScaleArtefact] = useMutation(EDIT_RISK_SCALE_ARTEFACT, {
    onCompleted: () => {
      refetch();
    },
  });

  const [editRiskScale] = useMutation(EDIT_RISK_SCALE, {
    onCompleted: () => {
      refetch();
    },
  });

  const [editRank] = useMutation(EDIT_RANK, {
    onCompleted: () => {
      refetch();
    },
  });

  const [addModels] = useMutation(ADD_MODELS, {
    onCompleted: () => {
      refetch();
    },
  });

  const [deleteModels] = useMutation(DELETE_MODELS, {
    onCompleted: () => {
      refetch();
    },
  });

  const [deleteRank] = useMutation(DELETE_RANK, {
    onCompleted: () => {
      refetch();
    },
  });

  const [addRank] = useMutation(ADD_RANK, {
    onCompleted: () => {
      refetch();
    },
  });

  if (!data)
    return (
      <Grid item sm={6}>
        Loading ...
      </Grid>
    );
  const { riskScale } = data;

  const handleAccept = async () => {
    setOpenModal(false);

    /**
     * Update risk scale status
     */
    await editRiskScale({
      variables: {
        ROOT_RISK_SCALE_ID: Number(id),
        RISK_SCALE_STATUS: 0,
      },
    });

    /**
     * Update risk scale end date
     */
    const getScaleEndDate = (date) => {
      const currentDate = moment().format('YYYY-MM-DD');

      if (!moment(date).isAfter(currentDate)) {
        return moment().format('YYYY-MM-DD');
      }
      return date;
    };

    const getCurrentScaleStartDate = (scale) => {
      let date;
      scale.ARTEFACTS.forEach(({ ARTEFACT_TECH_LABEL, VALUES }) => {
        if (ARTEFACT_TECH_LABEL === 'risk_scale_start_date') {
          date = VALUES[0].ARTEFACT_STRING_VALUE;
        }
      });

      return date;
    };

    await addRiskScaleArtefact({
      variables: {
        data: {
          ARTEFACT_TECH_LABEL: 'risk_scale_end_date',
          ARTEFACT_ID: 301,
          ARTEFACT_VALUE_ID: null,
          ARTEFACT_STRING_VALUE: getScaleEndDate(getCurrentScaleStartDate(riskScale)),
        },
        ROOT_RISK_SCALE_ID: Number(id),
      },
    });
  };

  const handleReject = () => {
    setOpenModal(false);
  };

  const isEditable = riskScale.RISK_SCALE_IS_ACTIVE_FLG === '1';

  return (
    <Grid container spacing={4}>
      <AcceptActionModal open={openModal} handleAccept={handleAccept} handleReject={handleReject} />
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={9}>
          <EditText
            variant="h6"
            text={riskScale.RISK_SCALE_NAME}
            editable={isEditable}
            mutate={(value) =>
              editRiskScale({
                variables: {
                  ROOT_RISK_SCALE_ID: +id,
                  RISK_SCALE_NAME: value,
                  RISK_SCALE_DESC: null,
                  RISK_SCALE_STATUS: null,
                },
              }).then((d) => d)
            }
            required
          />
        </Grid>
        <Grid item xs={3} style={{ display: 'flex', justifyContent: 'end' }}>
          {riskScale.RISK_SCALE_IS_ACTIVE_FLG === '1' && (
            <Button
              variant="contained"
              color="primary"
              onMouseDown={() => setOpenModal(true)}
              style={{ marginRight: 16 }}
            >
              Вывести из эксплуатации
            </Button>
          )}
        </Grid>
      </Grid>
      <Grid item xs={5} className={classes.mainInfo}>
        <ContentBlock label="Описание">
          <div className={classes.descInfo}>
            <EditText
              text={riskScale.RISK_SCALE_DESC || ''}
              editable={isEditable}
              mutate={(value) =>
                editRiskScale({
                  variables: {
                    ROOT_RISK_SCALE_ID: +id,
                    RISK_SCALE_NAME: null,
                    RISK_SCALE_DESC: value,
                    RISK_SCALE_STATUS: null,
                  },
                }).then((d) => d)
              }
            />
          </div>
        </ContentBlock>
        <ContentBlock label="Модели">
          <div className={classes.modelInfo}>
            <EditModel
              models={riskScale.MODELS}
              editable={isEditable}
              addModels={(riskScaleModels) =>
                addModels({
                  variables: {
                    ROOT_RISK_SCALE_ID: +id,
                    RISK_SCALE_MODELS: riskScaleModels,
                  },
                })
              }
              deleteModel={(modelId) =>
                deleteModels({
                  variables: {
                    ROOT_RISK_SCALE_ID: +id,
                    RISK_SCALE_MODELS: [modelId],
                  },
                })
              }
            />
          </div>
        </ContentBlock>
      </Grid>
      <Grid item xs={7} className={classes.secondInfo}>
        <ContentBlock label="Мета-информация">
          <Card className={classes.metaInfo}>
            <EditAttr
              data={artefactsMapping(riskScale.ARTEFACTS)}
              editable={isEditable}
              editArtefact={({ rootRiskScaleId, artefactId, artefactValueId, artefactStringValue }) =>
                editRiskScaleArtefact({
                  variables: {
                    ROOT_RISK_SCALE_ID: rootRiskScaleId,
                    ARTEFACT_ID: artefactId,
                    ARTEFACT_VALUE_ID: artefactValueId,
                    ARTEFACT_STRING_VALUE: artefactStringValue,
                  },
                })
              }
              instId={+id}
            />
          </Card>
        </ContentBlock>
      </Grid>
      <Grid item md={12}>
        <ContentBlock label="Разряды шкалы">
          <div>
            <RangTable
              value={riskScale.RANKS}
              editable={isEditable}
              disabled
              onDelete={({ __typename, ...variables }) =>
                deleteRank({
                  variables: { data: variables },
                }).then((status) => status.data.removeRank)
              }
              onAdd={(variables) =>
                addRank({
                  variables: { data: variables, ROOT_RISK_SCALE_ID: +id },
                }).then((status) => status.data.addRank)
              }
              onEdit={({ __typename, ...variables }) =>
                editRank({
                  variables: { data: variables },
                }).then((status) => status.data.editRank)
              }
            />
          </div>
        </ContentBlock>
      </Grid>
    </Grid>
  );
};

export default Scale;
