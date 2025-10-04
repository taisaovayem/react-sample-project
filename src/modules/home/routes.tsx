import type { RouteObject } from "react-router-dom";
import { lazy, Suspense } from "react";

const HomePage = lazy(() => import("./pages/HomePage"));

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Suspense fallback="Loading..."><HomePage /></Suspense>,
  }
];

export default routes;