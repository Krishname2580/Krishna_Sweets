
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import './assets/template/css/bootstrap.min.css';
import './assets/template/css/style.css';
import './assets/template/lib/animate/animate.min.css';
import './assets/template/lib/owlcarousel/assets/owl.carousel.min.css';
import './index.css';

import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </React.StrictMode>
);
