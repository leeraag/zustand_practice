import { Layout } from './components';
import { ReactRouterAppProvider } from '@toolpad/core/react-router';
import { AppRouter } from './routes';
import { NAVIGATION } from './contants';
import './App.scss';

function App() {
  return (
    <ReactRouterAppProvider 
      navigation={NAVIGATION}
      branding={{
        logo: <img src="src/assets/zustand.png" alt="zustand logo" />,
        title: 'Zustand',
        homeUrl: '/',
      }}
    >
      <Layout>
        <AppRouter />
      </Layout>
    </ReactRouterAppProvider>
  );
}

export default App;
