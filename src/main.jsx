import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom';
import {RouterFile } from './routes/Router.jsx';


createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <RouterFile />
    </BrowserRouter>
)
