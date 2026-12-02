
import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App.jsx';

// Original template CSS
import './assets/template/css/bootstrap.min.css';
import './assets/template/css/style.css';

// Global CSS
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
