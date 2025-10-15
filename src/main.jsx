import React from 'react'
import ReactDOM from 'react-dom/client'
import Insem from './Insem'   // ✅ file must be Insem.jsx in the same folder
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Insem />
  </React.StrictMode>,
)
