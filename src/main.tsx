import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'katex/dist/katex.min.css'
import './index.css'
import App from './App'
import { AppProvider } from './context/AppContext'
import { RoadmapProvider } from './context/RoadmapContext'

const rootEl = document.getElementById('root')
if (!rootEl) throw new Error('Root element #root not found')

createRoot(rootEl).render(
  <StrictMode>
    <BrowserRouter>
      <AppProvider>
        <RoadmapProvider>
          <App />
        </RoadmapProvider>
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
)
