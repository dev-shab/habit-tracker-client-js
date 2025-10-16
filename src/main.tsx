import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import App from "@/App.tsx";
import router from "@/routes";
import "@/index.css";
import { UserProvider } from "./context/UserContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <UserProvider>
      <App>
        <RouterProvider router={router} />
      </App>
    </UserProvider>
  </StrictMode>
);
