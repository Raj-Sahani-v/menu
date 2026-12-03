import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles.css'
import App from './App.jsx'
import { LangProvider } from './i18n.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter><LangProvider><App /></LangProvider></BrowserRouter>
)
