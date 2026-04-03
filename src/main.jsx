import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom';
import { RouterFile } from './routes/Router.jsx';
import { Provider } from 'react-redux';
import { store } from './redux/reduxStore.js';


createRoot(document.getElementById('root')).render(
    <Provider store={store}>
        <BrowserRouter>
            <RouterFile />
        </BrowserRouter>
    </Provider >
)
