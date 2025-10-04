import type { RouteObject } from "react-router-dom";

export type ModuleDefinition = {
  routes?: RouteObject[];
  i18n?: Record<string, object>;
  modules?: ModuleDefinition[];
};

// type ModuleFactory = (config: ModuleDefinition) => ModuleDefinition;

export function module(defines: ModuleDefinition): ModuleDefinition {
  return defines;
}