import React from 'react'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import 'moment/locale/ru'

import RoutesComponent from './routes'

const { GIT_REVISION } = process.env

console.log('GIT_REVISION IS:', GIT_REVISION)

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/sum" replace />} />
      <Route index path="/sum/*" element={<RoutesComponent />} />
    </Routes>
  </BrowserRouter>
)

export default App
