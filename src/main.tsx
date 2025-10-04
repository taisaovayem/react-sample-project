import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router-dom";
import initI18n from "@/core/i18n";
import createAppRouter from "@/core/router";

async function bootstrap() {
  await initI18n();
  const router = createAppRouter();
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
}

bootstrap();