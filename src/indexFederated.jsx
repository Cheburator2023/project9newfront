import { createBridgeComponent } from '@module-federation/bridge-react'
import React, { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'

import { AppLayout } from './components/AppLayout/Layout/AppLayout'

const App = (props) => (
  <BrowserRouter>
    <AppLayout {...props} />
  </BrowserRouter>
)

export default createBridgeComponent({
  rootComponent: App,
})
