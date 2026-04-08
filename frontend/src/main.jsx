// Import StrictMode which enforces best practices and flags warnings in development
import { StrictMode } from 'react'

// Import createRoot to initialize the application in modern React 18+ syntax
import { createRoot } from 'react-dom/client'

// Import the global baseline CSS styling layout so the page looks good out of the box
import './index.css'

// Import our custom top-level App component which houses everything we built (the input box, the table, everything!)
import App from './App.jsx'

// Find the empty "root" HTML placeholder div located physically inside index.html, and inject our entire React Application directly into it! 
createRoot(document.getElementById('root')).render(
  // StrictMode wraps the App to provide extra safety checks and warnings in the console without affecting what users see
  <StrictMode>
    {/* This triggers everything inside App.jsx */}
    <App />
  </StrictMode>,
)
