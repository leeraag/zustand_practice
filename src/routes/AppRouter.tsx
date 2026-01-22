import { Route, Routes } from 'react-router-dom';
import { routeConfig } from './routeConfig';

const AppRouter = () => (
    <Routes>
      {Object.values(routeConfig).map(({ path, element }) => (
        <Route path={path} element={element} key={path} />
      ))}
    </Routes>
);

export { AppRouter };