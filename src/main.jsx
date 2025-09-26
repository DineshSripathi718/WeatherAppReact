import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Country from './Country.jsx'
import Header from './Header.jsx'
import {BrowserRouter, Route, Routes} from 'react-router';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />}></Route>
        <Route path='/country' element={<Country />}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
