import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// scroll bar
import 'simplebar/src/simplebar.css';

// third-party
import { Provider as ReduxProvider } from 'react-redux';

// apex-chart
import 'assets/third-party/apex-chart.css';

// toast Notify
import { Toaster } from 'sonner';
// project import
import App from './App';
import { store } from 'store';
import { getCookie, setCookie, eraseCookie } from 'utils/cookie';

const TOKEN_KEY = process.env.REACT_APP_TOKEN || 'adminToken';
const REFRESH_TOKEN_KEY = process.env.REACT_APP_REFRESHTOKEN || 'adminTokenRefresh';

const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const isLocalSubdomain = window.location.hostname.includes('.local.');

const isDevOrFeatureBranch =
  isLocalhost ||
  (window.location.port !== "" && window.location.port !== "80" && window.location.port !== "443" && !isLocalSubdomain);



// ==============================|| MAIN - REACT DOM RENDER  ||============================== //

const container = document.getElementById('root');
const root = createRoot(container); // createRoot(container!) if you use TypeScript
root.render(
  <ReduxProvider store={store}>
    <BrowserRouter basename="/">
      <App />
      <Toaster position="top-right" richColors />
    </BrowserRouter>
  </ReduxProvider>
);
