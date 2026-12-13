import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// Each page ships as its own pre-built HTML file; React takes over that HTML (hydrate).
if (root.hasChildNodes() && import.meta.env.MODE !== 'preview') ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
