import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import { mergeModules } from "./module-loader";
import AppModule from "@/modules/app.module";

export default async function initI18n() {
  const merged = mergeModules(AppModule);
  const i18nResources: Record<string, object> = {};

  for (const [lang, data] of Object.entries(merged.i18n || {})) {
    i18nResources[lang] = {
      translation: data,
    };
  }

  await i18next.use(initReactI18next).init({
    lng: "en",
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });
}
