import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// No StrictMode on purpose: the motion engine initialises once and owns the DOM it animates.
createRoot(document.getElementById('root')).render(<App />);
