import { createBrowserRouter } from "react-router";
import Dashboard from "@/pages/Dashboard";
import SignUp from "@/pages/Signup";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
]);

export default router;
