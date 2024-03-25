import React, { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import routes from './constants';

function RoutesComponent() {
  return (
    <Routes>
      <Route index element={<Navigate to="home" replace />} />
      {routes.map((route) => {
        const RouteComponent = lazy(() => import(`../../${route.componentName}/index`));

        return (
          <Route
            key={`${route.name}`}
            path={route.path}
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <RouteComponent key={route.componentName} />
              </Suspense>
            }
          />
        );
      })}
    </Routes>
  );
}

export default RoutesComponent;
