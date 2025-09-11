import React from 'react'
import ReactDOM from 'react-dom'
import { BrowserRouter } from 'react-router-dom'

import { AppLayout } from './components/AppLayout/Layout/AppLayout'

const App = () => (
  <BrowserRouter>
    <AppLayout />
  </BrowserRouter>
)

ReactDOM.render(<App />, document.getElementById('root'))
