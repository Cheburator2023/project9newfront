import MomentUtils from '@date-io/moment'
import { ThemeProvider } from '@material-ui/core/styles'
import { MuiPickersUtilsProvider } from '@material-ui/pickers'
import React, { useState } from 'react'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { useLocation } from 'react-router-dom'

import { SUM_MF_PREFIX } from './constants'
import useStyles from './styles'
import { UserContext } from './UserContext'

import FetchProvider from '../../../shared/FetchProvider'
import theme from '../../../theme'
import { AppConfigContext } from '../../App/AppConfigContext'
import { AppRoutes } from '../../App/AppRoutes'
import LayoutHeader from '../Header'
import subMenuByPath from '../Header/subMenuItems'
import LayoutMenu from '../Menu'

export const Layout = ({ user, urlConfig }) => {
  const [headerMenuOpened, setHeaderMenuOpened] = useState(true)
  const [mainMenuOpened, setMainMenuOpened] = useState(true)
  const { pathname } = useLocation()

  const pathnameWithoutPrefix = pathname.substring(SUM_MF_PREFIX.length)
  const tabsCount = subMenuByPath(pathnameWithoutPrefix).items.length
  const classes = useStyles({ tabsCount })
  const contentClass = `${classes.content} ${headerMenuOpened && classes.contentOpen} ${
    mainMenuOpened && classes.contentMain
  }`

  return (
    <AppConfigContext.Provider value={urlConfig}>
      <FetchProvider user={user}>
        <ThemeProvider theme={theme}>
          <MuiPickersUtilsProvider utils={MomentUtils}>
            <DndProvider backend={HTML5Backend}>
              <UserContext.Provider value={user}>
                <div className={classes.root}>
                  <LayoutMenu setMainMenuOpened={setMainMenuOpened} mainMenuOpened={mainMenuOpened} user={user} />
                  <LayoutHeader
                    setHeaderMenuOpened={setHeaderMenuOpened}
                    headerMenuOpened={headerMenuOpened}
                    mainMenuOpened={mainMenuOpened}
                    user={user}
                  />
                  <div className={contentClass}>
                    <AppRoutes />
                  </div>
                </div>
              </UserContext.Provider>
            </DndProvider>
          </MuiPickersUtilsProvider>
        </ThemeProvider>
      </FetchProvider>
    </AppConfigContext.Provider>
  )
}
