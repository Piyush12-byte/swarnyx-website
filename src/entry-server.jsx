import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { AppRoutes } from './App'
import { basename } from './lib/TransitionRouter'
export { seo, pageTitle } from './config/seo'
export { site } from './config/site'

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter basename={basename} location={basename === '/' ? url : basename + url}>
        <AppRoutes />
      </StaticRouter>
    </React.StrictMode>,
  )
}
