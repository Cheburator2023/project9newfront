import { ApolloProvider } from '@apollo/client'
import MomentUtils from '@date-io/moment'
import { ThemeProvider } from '@material-ui/core/styles'
import { MuiPickersUtilsProvider } from '@material-ui/pickers'
import React, { useState } from 'react'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { useLocation } from 'react-router-dom'
import { SWRConfig } from 'swr'

import { getApolloClient } from './apolloClient'
import { SUM_MF_PREFIX } from './constants'
import { getGraphQLClient } from './graphQLClient'
import { KeycloakProvider } from './KeycloakContext'
import useStyles from './styles'
import { UserContext } from './UserContext'

import FetchProvider from '../../../shared/FetchProvider'
import theme from '../../../theme'
import { AppConfigContext } from '../../App/AppConfigContext'
import { AppRoutes } from '../../App/AppRoutes'
import LayoutHeader from '../Header'
import subMenuByPath from '../Header/subMenuItems'
import { MainMenu } from '../Menu'

export const AppLayout = (props) => {
  console.log('🐸 Pepe said >> AppLayout >> props:', props)
  const { uri, userPermissions, token, user, urlConfig, keycloak } = props

  const [headerMenuOpened, setHeaderMenuOpened] = useState(true)
  const [mainMenuOpened, setMainMenuOpened] = useState(true)
  const { pathname } = useLocation()

  const pathnameWithoutPrefix = pathname.substring(SUM_MF_PREFIX.length)
  const tabsCount = subMenuByPath(pathnameWithoutPrefix).items.length
  const classes = useStyles({ tabsCount })
  const contentClass = `${classes.content} ${headerMenuOpened && classes.contentOpen} ${
    mainMenuOpened && classes.contentMain
  }`

  const _urlConfig = urlConfig || {}
  const _user = user || {}

  const apolloClient = getApolloClient(token, uri, keycloak, userPermissions)

  const graphQLClient = getGraphQLClient(token, uri, keycloak, userPermissions)

  return (
    <ApolloProvider client={apolloClient}>
      <SWRConfig
        value={{
          fetcher: graphQLClient,
          loadingTimeout: 10000,
        }}
      >
        <AppConfigContext.Provider value={_urlConfig}>
          <KeycloakProvider keycloak={keycloak}>
            <FetchProvider user={_user}>
              <ThemeProvider theme={theme}>
                <MuiPickersUtilsProvider utils={MomentUtils}>
                  <DndProvider backend={HTML5Backend}>
                    <UserContext.Provider value={_user}>
                      <div className={classes.root}>
                        <MainMenu
                          setMainMenuOpened={setMainMenuOpened}
                          mainMenuOpened={mainMenuOpened}
                          user={_user}
                          keycloak={keycloak}
                        />
                        <LayoutHeader
                          setHeaderMenuOpened={setHeaderMenuOpened}
                          headerMenuOpened={headerMenuOpened}
                          mainMenuOpened={mainMenuOpened}
                          user={_user}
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
          </KeycloakProvider>
        </AppConfigContext.Provider>
      </SWRConfig>
    </ApolloProvider>
  )
}
