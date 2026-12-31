import { RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { HelmetProvider } from 'react-helmet-async';
import { store } from './redux/store';
import { AuthBootstrap } from './components/auth/AuthBootstrap';
import { router } from './router';
import { Toaster } from './components/ui/Toaster';
import { ErrorBoundary } from './components/ui/ErrorBoundary';

function App() {
  return (
    <Provider store={store}>
        <HelmetProvider>
          <ErrorBoundary>
            <AuthBootstrap>
              <RouterProvider router={router} />
            </AuthBootstrap>
          </ErrorBoundary>
          <Toaster />
        </HelmetProvider>
    </Provider>
  );
}

export default App;