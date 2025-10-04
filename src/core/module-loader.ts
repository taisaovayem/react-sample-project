import type { ModuleDefinition } from "./module";


export function mergeModules(root: ModuleDefinition): ModuleDefinition {
  const merged: ModuleDefinition = {
    routes: [...(root.routes ?? [])],
    i18n: { ...(root.i18n ?? {}) },
    modules: [],
  };

  for (const child of root.modules ?? []) {
    const sub = mergeModules(child);

    // Merge routes
    merged.routes!.push(...(sub.routes ?? []));

    // Merge i18n
    for (const [lang, content] of Object.entries(sub.i18n ?? {})) {
      merged.i18n![lang] = {
        ...(merged.i18n![lang] ?? {}),
        ...content,
      };
    }
  }

  return merged;
}