import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App.jsx'
import './index.css';
import { store } from './store/store';

const token = localStorage.getItem('token');
const userJSON = localStorage.getItem('user');

if (token && userJSON) {
    try {
        const user = JSON.parse(userJSON);

        store.dispatch({
            type: 'SET_USER',
            payload: { ...user, token },
        });
    } catch {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
}


const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
