import { Drawer, List, ListItem, ListItemIcon, ListItemText, Divider } from '@material-ui/core'
import { Menu, MenuOpen } from '@material-ui/icons'
import React, { useCallback, useContext } from 'react'

import { LogoutButton } from './LogoutButton'
import MenuItemsList from './MenuItemsList'
import useStyles from './styles'

import { useKeycloakClient } from '../../../keycloak/useKeycloakClient'
import { AppConfigContext } from '../../App/AppConfigContext'
import { getPrimaryMenuItems, secondaryMenuItems } from '../Layout/constants'

const filter = (groups) => (item) => {
  let check = true
  if (item.disable) {
    check = check && !item.disable.filter((g) => groups.includes(g)).length
  }
  if (item.filter) {
    check = check && item.allow.filter((g) => groups.includes(g)).length > 0
  }
  return check
}

const MainMenu = ({ mainMenuOpened, user, setMainMenuOpened }) => {
  const { KABVAL_URL } = useContext(AppConfigContext)

  const { keycloak } = useKeycloakClient()

  const classes = useStyles()
  const primaryMenuItems = getPrimaryMenuItems(KABVAL_URL)

  const drawerClass = `${classes.root} ${mainMenuOpened ? classes.rootOpen : classes.rootClose}`
  const paperClass = `${classes.paper} ${mainMenuOpened ? classes.rootOpen : classes.rootClose}`

  const menuMainHandleClick = () => setMainMenuOpened(!mainMenuOpened)

  const handleClickLogout = useCallback(() => {
    keycloak.logout({ redirectUri: window.location.origin })
  }, [keycloak])

  return (
    <Drawer variant="permanent" className={drawerClass} classes={{ paper: paperClass }}>
      <div className={classes.toolbar}>
        <List component="div">
          <ListItem>
            <ListItemIcon onClick={menuMainHandleClick}>
              {mainMenuOpened ? <MenuOpen style={{ fill: '#ffffff' }} /> : <Menu style={{ fill: '#ffffff' }} />}
            </ListItemIcon>
            <ListItemText
              primary="СУM"
              classes={{
                root: classes.text,
              }}
            />
          </ListItem>
        </List>
      </div>
      <Divider className={classes.divider} />
      <MenuItemsList items={user.groups && primaryMenuItems.filter(filter(user.groups))} />
      <Divider className={classes.divider} />
      <MenuItemsList items={user.groups && secondaryMenuItems.filter(filter(user.groups))} />
      <LogoutButton onClick={handleClickLogout} mainMenuOpened={mainMenuOpened} />
    </Drawer>
  )
}

export default MainMenu
