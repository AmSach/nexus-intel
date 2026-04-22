import React from 'react'
import ReactDOM from 'react-dom/client'
import AppMobile from './App.mobile'
import './index.css'
import { inject } from '@vercel/analytics'

inject()

ReactDOM.createRoot(document.getElementById('root')).render(
  <AppMobile />
)