import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom"

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  // {/* </StrictMode>, */}
)
// comment the strict mode if you want the movies to not load twice
// as this is making the movies to generate twice and the latest one is brong displayed 