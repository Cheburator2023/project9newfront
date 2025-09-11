import MomentUtils from '@date-io/moment'
import CssBaseline from '@material-ui/core/CssBaseline'
import { ThemeProvider } from '@material-ui/core/styles'
import { MuiPickersUtilsProvider } from '@material-ui/pickers'
import React, { useState, useEffect } from 'react'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'

import { AppConfigContext } from './AppConfigContext'
import { AppRoutes } from './AppRoutes'

import { getConfig } from '../../config'
import theme from '../../theme'

export const AppWithProviders = () => {
  const [config, setConfig] = useState()

  useEffect(() => {
    ;(async () => {
      setConfig(await getConfig())
    })()
  }, [])

  if (!config) {
    return null
  }

  return (
    <AppConfigContext.Provider value={config}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <MuiPickersUtilsProvider utils={MomentUtils}>
          <DndProvider backend={HTML5Backend}>
            <AppRoutes />
          </DndProvider>
        </MuiPickersUtilsProvider>
      </ThemeProvider>
    </AppConfigContext.Provider>
  )
}
