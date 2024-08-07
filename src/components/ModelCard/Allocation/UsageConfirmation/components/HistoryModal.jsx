import {
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Paper,
  Typography
} from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'
import AccountCircleIcon from '@material-ui/icons/AccountCircle'
import { useMemo } from 'react'

import useSWR from 'swr'

import Modal from '../../../../../shared/Modal/index'

import { GET_USAGE_CONFIRMATION_HISTORY } from '../queries'

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(4),
    width: 700,
    maxWidth: 'calc(100vw - 100px)'
  },
  inline: {
    display: 'inline'
  }
}))

const History = ({ model_id, quarter, effective_year, show_confirm }) => {
  const classes = useStyles()

  const { data, error } = useSWR([GET_USAGE_CONFIRMATION_HISTORY, {
    model_id,
    quarter,
    effective_year
  }])

  const sortedData = useMemo(() => {
    if (!data) return []
    return data.getModelUsageConfirmationHistory.sort((a, b) =>
      new Date(b.EFFECTIVE_FROM) - new Date(a.EFFECTIVE_FROM)
    )
  }, [data])

  if (error) return <div>Error loading data</div>
  if (!data) return <div>Loading...</div>

  return (
    <Paper className={ classes.root }>
      <Typography variant="h6" color="textPrimary" gutterBottom>История изменения поля «Артефакт» в { quarter }Q</Typography>
      <List>
        { !sortedData.length && <Typography variant="body2" color="textPrimary">История не найдена</Typography> }
        { sortedData.map((entry, index) => (
          <ListItem key={ `list.item.${ index }` }>
            <ListItemAvatar>
              <Avatar>
                <AccountCircleIcon/>
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={
                <>
                  <Typography variant="body2" color="textPrimary" className={ classes.inline }>
                    { entry.CREATOR_FULL_NAME || 'Автор неизвестен' }
                  </Typography>
                  <span>&nbsp;&nbsp;</span>
                  <Typography variant="body2" color="textSecondary" className={ classes.inline }>
                    { new Date(entry.EFFECTIVE_FROM).toLocaleString() }
                  </Typography>
                </>
              }
              secondary={
                show_confirm ? (
                  <Typography variant="body2" color="textPrimary">
                    { entry.hasOwnProperty('CONFIRMED') ? `Подтверждение использования: ${ entry.CONFIRMED ? 'Да' : 'Нет' }` : 'Значение отсутствует' }
                  </Typography>

                ) : (
                  <Typography variant="body2" color="textPrimary">
                    { entry.ARTIFACT_LINK || 'Значение отсутствует' }
                  </Typography>
                )
              }
            />
          </ListItem>
        )) }
      </List>
    </Paper>
  )
}

const HistoryModal = (props) => (
  <Modal open={ props.open } handleClose={ props.handleClose }>
    <History { ...props.open } />
  </Modal>
)

export default HistoryModal
