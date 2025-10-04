import { createBrowserRouter } from "react-router-dom";
import { mergeModules } from "./module-loader";
import AppModule from "@/modules/app.module";

export default function createAppRouter() {
  const merged = mergeModules(AppModule);
  const routes = merged.routes ?? [];

  return createBrowserRouter(routes);
}
