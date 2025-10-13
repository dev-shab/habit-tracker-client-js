import Dashboard from "@/pages/Dashboard";
import Signup from "@/pages/Signup";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
]);

export default router;
