import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { routes, routeComponents } from './routes/routes';
import { FaCoffee } from 'react-icons/fa';

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <FaCoffee className="animate-spin text-3xl text-caramel" />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {routes.map(({ path, component }) => {
          const Component = routeComponents[component];
          return (
            <Route
              key={path}
              path={path}
              element={
                <Suspense fallback={<PageFallback />}>
                  <Component />
                </Suspense>
              }
            />
          );
        })}
      </Route>
    </Routes>
  );
}
